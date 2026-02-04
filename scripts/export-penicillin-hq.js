const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const os = require('os');

// Configuration - Match exact local display
const CONFIG = {
  // Use your actual screen resolution for perfect match
  width: 2560,   // Retina MacBook Pro width (or change to your screen)
  height: 1440,  // Retina MacBook Pro height
  deviceScaleFactor: 2, // Retina display scale (2x for crisp text)
  totalSlides: 7,
  slideDisplayTime: 6000, // 6 seconds per slide
  fps: 60, // Higher frame rate for smoother video
  transitionTime: 800,
  baseUrl: 'http://localhost:3000/penicillin'
};

// Parse command line arguments
const args = process.argv.slice(2);
const saveToDesktop = args.includes('--desktop');
const noMusic = args.includes('--no-music');

// Override resolution if specified
if (args.includes('--4k')) {
  CONFIG.width = 3840;
  CONFIG.height = 2160;
  CONFIG.deviceScaleFactor = 1;
}
if (args.includes('--1440p')) {
  CONFIG.width = 2560;
  CONFIG.height = 1440;
  CONFIG.deviceScaleFactor = 1;
}

function getSlideName(index) {
  const names = [
    'Title - The Real Story Behind Penicillin',
    'Problem - A World Without Antibiotics', 
    'Discovery - Fleming\'s Messy Lab Bench',
    'Development - Oxford\'s Unsung Heroes',
    'Breakthrough - The Moldy Cantaloupe',
    'Impact - The Wonder Drug Saves the World',
    'Legacy - Nobel Prize & Lasting Impact'
  ];
  return names[index] || `Slide ${index + 1}`;
}

async function exportVideo() {
  const effectiveWidth = CONFIG.width * CONFIG.deviceScaleFactor;
  const effectiveHeight = CONFIG.height * CONFIG.deviceScaleFactor;
  
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║  🧫 PENICILLIN PRESENTATION - HIGHEST QUALITY EXPORT           ║
║  Lossless Screenshot Method for Perfect Quality                ║
╚════════════════════════════════════════════════════════════════╝
`);

  console.log(`Viewport: ${CONFIG.width}x${CONFIG.height}`);
  console.log(`Device Scale: ${CONFIG.deviceScaleFactor}x (Retina)`);
  console.log(`Effective Resolution: ${effectiveWidth}x${effectiveHeight}`);
  console.log(`Frame Rate: ${CONFIG.fps} fps`);
  console.log(`Slides: ${CONFIG.totalSlides}`);
  console.log(`Time per slide: ${CONFIG.slideDisplayTime / 1000}s`);
  console.log(`Background Music: ${noMusic ? 'Disabled' : 'Enabled'}\n`);

  // Create temp directory for frames
  const tempDir = path.join(os.tmpdir(), 'penicillin-hq-export-' + Date.now());
  const framesDir = path.join(tempDir, 'frames');
  fs.mkdirSync(framesDir, { recursive: true });

  console.log('🎬 Starting high-quality capture...\n');

  // Launch browser with exact local rendering
  const browser = await chromium.launch({ 
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--font-render-hinting=none', // Better font rendering
      '--disable-lcd-text', // Smoother text
      '--force-color-profile=srgb'
    ]
  });
  
  const context = await browser.newContext({
    viewport: { width: CONFIG.width, height: CONFIG.height },
    deviceScaleFactor: CONFIG.deviceScaleFactor,
    colorScheme: 'dark',
    forcedColors: 'none'
  });
  
  const page = await context.newPage();

  // Disable animations for cleaner screenshots during transitions
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        transition-duration: 0.001ms !important;
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
      }
    `
  });

  let frameNumber = 0;
  const framesPerSlide = Math.floor((CONFIG.slideDisplayTime / 1000) * CONFIG.fps);
  const transitionFrames = Math.floor((CONFIG.transitionTime / 1000) * CONFIG.fps);

  try {
    // Navigate to presentation
    console.log('📄 Loading penicillin presentation...');
    await page.goto(`${CONFIG.baseUrl}?videoExport=true`, { 
      waitUntil: 'networkidle',
      timeout: 60000 
    });
    
    // Wait for full render
    await page.waitForTimeout(2000);
    
    // Re-enable animations after initial load
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          transition-duration: unset !important;
          animation-duration: unset !important;
          animation-iteration-count: unset !important;
        }
      `
    });
    
    // Wait for animations to settle
    await page.waitForTimeout(1500);
    
    console.log('✓ Page loaded\n');

    // Capture each slide
    for (let slide = 0; slide < CONFIG.totalSlides; slide++) {
      console.log(`📊 Capturing Slide ${slide + 1}/${CONFIG.totalSlides}: ${getSlideName(slide)}`);
      
      if (slide > 0) {
        // Navigate to next slide
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(1200); // Wait for transition to complete
      }

      // Capture multiple frames for this slide (for video duration)
      const startFrame = frameNumber;
      for (let f = 0; f < framesPerSlide; f++) {
        const framePath = path.join(framesDir, `frame-${String(frameNumber).padStart(6, '0')}.png`);
        await page.screenshot({ 
          path: framePath,
          type: 'png',
          // fullPage: false ensures we get exact viewport
        });
        frameNumber++;
        
        // Show progress every second
        if (f % CONFIG.fps === 0) {
          process.stdout.write(`  Frame ${frameNumber} (${Math.floor(f / CONFIG.fps)}s)...\r`);
        }
      }
      console.log(`  ✓ Captured ${framesPerSlide} frames (${startFrame}-${frameNumber - 1})`);
    }

    // Capture Thank You slide
    console.log('\n🎯 Capturing Thank You page...');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(1500);
    
    // Capture 4 seconds of thank you
    const thankYouFrames = 4 * CONFIG.fps;
    for (let f = 0; f < thankYouFrames; f++) {
      const framePath = path.join(framesDir, `frame-${String(frameNumber).padStart(6, '0')}.png`);
      await page.screenshot({ path: framePath, type: 'png' });
      frameNumber++;
    }
    console.log(`  ✓ Captured ${thankYouFrames} frames for Thank You`);

    console.log(`\n✅ Screenshot capture complete! Total frames: ${frameNumber}\n`);

  } catch (error) {
    console.error('❌ Error during capture:', error.message);
  }

  await browser.close();

  // Determine output path
  let outputDir;
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  
  if (saveToDesktop) {
    outputDir = path.join(os.homedir(), 'Desktop');
  } else {
    outputDir = path.join(process.cwd(), 'exports');
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, `penicillin-hq-${timestamp}.mp4`);
  const outputPathWithMusic = path.join(outputDir, `penicillin-hq-music-${timestamp}.mp4`);

  // Convert frames to video with highest quality settings
  console.log('🎞️ Creating video from frames (highest quality H.264)...');
  console.log(`   Input: ${frameNumber} PNG frames at ${CONFIG.fps} fps`);
  console.log(`   Output: ${effectiveWidth}x${effectiveHeight} @ CRF 12 (near-lossless)\n`);
  
  try {
    // Use highest quality encoding settings
    // CRF 12 = near lossless, preset slow = better compression
    // -tune stillimage optimizes for presentation content
    execSync(`ffmpeg -y -framerate ${CONFIG.fps} -i "${framesDir}/frame-%06d.png" \
      -c:v libx264 \
      -preset slow \
      -crf 12 \
      -tune stillimage \
      -pix_fmt yuv420p \
      -movflags +faststart \
      -vf "scale=${effectiveWidth}:${effectiveHeight}:flags=lanczos" \
      "${outputPath}"`, { stdio: 'inherit' });
    
    console.log(`\n✅ High-quality video created: ${outputPath}`);
    
    // Get file size
    const stats = fs.statSync(outputPath);
    const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`📁 File size: ${fileSizeMB} MB`);
    
  } catch (error) {
    console.error('❌ Failed to create video:', error.message);
    return;
  }

  // Add background music if enabled
  if (!noMusic) {
    console.log('\n🎵 Adding background music...');
    
    // Check for local music file
    const localMusicPaths = [
      path.join(process.cwd(), 'public', 'music', 'background.mp3'),
      path.join(process.cwd(), 'public', 'background-music.mp3'),
      path.join(process.cwd(), 'assets', 'background-music.mp3'),
    ];
    
    let musicPath = localMusicPaths.find(p => fs.existsSync(p));
    
    if (!musicPath) {
      // Generate ambient music
      console.log('🎼 Generating ambient background music...');
      musicPath = path.join(tempDir, 'ambient-music.mp3');
      
      try {
        // Create calming ambient pad with multiple harmonics
        execSync(`ffmpeg -y -f lavfi -i "sine=frequency=174:duration=120" \
          -f lavfi -i "sine=frequency=261:duration=120" \
          -f lavfi -i "sine=frequency=329:duration=120" \
          -f lavfi -i "sine=frequency=392:duration=120" \
          -filter_complex "\
            [0:a]volume=0.15[a0];\
            [1:a]volume=0.12[a1];\
            [2:a]volume=0.10[a2];\
            [3:a]volume=0.08[a3];\
            [a0][a1][a2][a3]amix=inputs=4:duration=longest,\
            lowpass=f=3000,\
            highpass=f=80,\
            afade=t=in:st=0:d=3,\
            afade=t=out:st=117:d=3[out]" \
          -map "[out]" -c:a libmp3lame -b:a 256k "${musicPath}"`, { stdio: 'pipe' });
        console.log('✓ Ambient music generated');
      } catch (e) {
        console.log('⚠ Could not generate music');
        musicPath = null;
      }
    }
    
    if (musicPath) {
      try {
        // Get video duration
        const durationOutput = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${outputPath}"`, { encoding: 'utf8' });
        const duration = parseFloat(durationOutput.trim());
        
        console.log(`🎵 Mixing music with video (duration: ${Math.round(duration)}s)...`);
        
        // Mix with video - 18% volume, fade in/out
        execSync(`ffmpeg -y -i "${outputPath}" -stream_loop -1 -i "${musicPath}" \
          -filter_complex "[1:a]volume=0.18,afade=t=in:st=0:d=2,afade=t=out:st=${duration - 3}:d=3[bg];[bg]atrim=0:${duration}[a]" \
          -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k -shortest "${outputPathWithMusic}"`, { stdio: 'inherit' });
        
        // Replace original with version with music
        fs.unlinkSync(outputPath);
        
        console.log(`\n✅ Final video with music: ${outputPathWithMusic}`);
        
        const finalStats = fs.statSync(outputPathWithMusic);
        const finalSizeMB = (finalStats.size / (1024 * 1024)).toFixed(2);
        console.log(`📁 Final file size: ${finalSizeMB} MB`);
        
      } catch (error) {
        console.log(`⚠ Could not add music: ${error.message}`);
        console.log(`✅ Video without music: ${outputPath}`);
      }
    }
  }

  // Cleanup
  console.log('\n🧹 Cleaning up temporary files...');
  fs.rmSync(tempDir, { recursive: true, force: true });
  
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║  🎉 EXPORT COMPLETE!                                           ║
╠════════════════════════════════════════════════════════════════╣
║  Resolution: ${String(effectiveWidth + 'x' + effectiveHeight).padEnd(45)}║
║  Quality: Near-lossless (CRF 12)                               ║
║  Frame Rate: ${String(CONFIG.fps + ' fps').padEnd(46)}║
╚════════════════════════════════════════════════════════════════╝
`);
}

// Run
exportVideo().catch(console.error);
