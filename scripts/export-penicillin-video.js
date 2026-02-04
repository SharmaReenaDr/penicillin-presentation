const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const os = require('os');

// Configuration
const CONFIG = {
  width: 1920,
  height: 1080,
  fps: 30,
  totalSlides: 7, // 7 sections for penicillin presentation
  slideDisplayTime: 5000, // 5 seconds per slide
  transitionTime: 1000,
  baseUrl: 'http://localhost:3000/penicillin'
};

// Parse command line arguments
const args = process.argv.slice(2);
const saveToDesktop = args.includes('--desktop');

async function exportVideo() {
  console.log('🎬 Starting Penicillin Presentation Video Export...\n');
  console.log(`Resolution: ${CONFIG.width}x${CONFIG.height}`);
  console.log(`Frame Rate: ${CONFIG.fps} fps`);
  console.log(`Slides: ${CONFIG.totalSlides}`);
  console.log(`Time per slide: ${CONFIG.slideDisplayTime / 1000}s\n`);

  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const context = await browser.newContext({
    viewport: { width: CONFIG.width, height: CONFIG.height },
    deviceScaleFactor: 1,
    colorScheme: 'dark'
  });
  
  const page = await context.newPage();

  // Create temp directory for frames
  const tempDir = path.join(os.tmpdir(), 'penicillin-video-export-' + Date.now());
  fs.mkdirSync(tempDir, { recursive: true });
  console.log(`📁 Temp directory: ${tempDir}\n`);

  let frameCount = 0;

  // Helper to capture frames for a duration
  async function captureFrames(duration, description) {
    const frames = Math.floor((duration / 1000) * CONFIG.fps);
    console.log(`  Capturing ${frames} frames for ${description}...`);
    
    for (let i = 0; i < frames; i++) {
      const framePath = path.join(tempDir, `frame_${String(frameCount).padStart(6, '0')}.png`);
      await page.screenshot({ path: framePath });
      frameCount++;
      
      // Show progress every 30 frames (1 second at 30fps)
      if (frameCount % 30 === 0) {
        process.stdout.write(`\r  Frame ${frameCount}...`);
      }
      
      // Small delay between frames
      await page.waitForTimeout(1000 / CONFIG.fps);
    }
    console.log('');
  }

  try {
    // Navigate to presentation in video export mode
    console.log('📄 Loading penicillin presentation...');
    await page.goto(`${CONFIG.baseUrl}?videoExport=true`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    
    // Capture home page briefly
    console.log('\n🏠 Capturing home page...');
    await captureFrames(3000, 'home page');
    
    // Start presentation with Space key
    console.log('\n▶️ Starting presentation...');
    await page.keyboard.press(' ');
    await page.waitForTimeout(1000);

    // Navigate through all slides
    for (let slide = 0; slide < CONFIG.totalSlides; slide++) {
      console.log(`\n📊 Slide ${slide + 1}/${CONFIG.totalSlides}`);
      
      // Wait for slide transition
      await page.waitForTimeout(CONFIG.transitionTime);
      
      // Capture this slide
      await captureFrames(CONFIG.slideDisplayTime, `slide ${slide + 1}`);
      
      // Navigate to next slide (except for last one)
      if (slide < CONFIG.totalSlides - 1) {
        await page.keyboard.press('ArrowRight');
      }
    }

    // Navigate to CTA page
    console.log('\n🎯 Navigating to Call to Action...');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(1500);
    
    // Capture CTA page
    console.log('\n📞 Capturing Call to Action page...');
    await captureFrames(5000, 'CTA page');

    console.log(`\n✅ Captured ${frameCount} total frames\n`);

    // Determine output path
    let outputDir;
    let outputPath;
    
    if (saveToDesktop) {
      outputDir = path.join(os.homedir(), 'Desktop');
      outputPath = path.join(outputDir, 'penicillin-presentation.mp4');
    } else {
      outputDir = path.join(process.cwd(), 'exports');
      fs.mkdirSync(outputDir, { recursive: true });
      outputPath = path.join(outputDir, 'penicillin-presentation.mp4');
    }

    // Use ffmpeg to create video with H.264 codec
    console.log('🎞️ Creating video with ffmpeg...');
    const ffmpegCmd = `ffmpeg -y -framerate ${CONFIG.fps} -i "${path.join(tempDir, 'frame_%06d.png')}" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart "${outputPath}"`;
    
    console.log(`Running: ${ffmpegCmd}\n`);
    execSync(ffmpegCmd, { stdio: 'inherit' });

    console.log(`\n✅ Video exported to: ${outputPath}`);
    console.log(`📊 Total frames: ${frameCount}`);
    console.log(`⏱️ Duration: ~${Math.round(frameCount / CONFIG.fps)} seconds`);

    // Cleanup temp directory
    console.log('\n🧹 Cleaning up temporary files...');
    fs.rmSync(tempDir, { recursive: true, force: true });

  } catch (error) {
    console.error('❌ Error during export:', error);
  } finally {
    await browser.close();
  }
}

// Run the export
exportVideo().catch(console.error);
