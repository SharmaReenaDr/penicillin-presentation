const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const os = require('os');
const https = require('https');
const http = require('http');

// Configuration
const CONFIG = {
  width: 3840,  // 4K UHD
  height: 2160, // 4K UHD
  totalSlides: 7,
  slideDisplayTime: 6000, // 6 seconds per slide
  transitionTime: 1000,
  baseUrl: 'http://localhost:3000/penicillin'
};

// Parse command line arguments
const args = process.argv.slice(2);
const saveToDesktop = args.includes('--desktop');
const resolution = args.includes('--1080p') ? '1080p' : '4k';
const noMusic = args.includes('--no-music');

// Adjust resolution if 1080p requested
if (resolution === '1080p') {
  CONFIG.width = 1920;
  CONFIG.height = 1080;
}

// Download a file from URL
function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(destPath);
    
    protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        file.close();
        fs.unlinkSync(destPath);
        downloadFile(redirectUrl, destPath).then(resolve).catch(reject);
        return;
      }
      
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download: ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(destPath);
      });
    }).on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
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
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║  🧫 PENICILLIN PRESENTATION VIDEO EXPORT                  ║
║  ${resolution === '4k' ? '4K Ultra HD' : '1080p Full HD'} with Royalty-Free Background Music           ║
╚═══════════════════════════════════════════════════════════╝
`);

  console.log(`Resolution: ${CONFIG.width}x${CONFIG.height} (${resolution.toUpperCase()})`);
  console.log(`Slides: ${CONFIG.totalSlides}`);
  console.log(`Time per slide: ${CONFIG.slideDisplayTime / 1000}s`);
  console.log(`Background Music: ${noMusic ? 'Disabled' : 'Enabled'}\n`);

  // Create temp directory
  const tempDir = path.join(os.tmpdir(), 'penicillin-export-' + Date.now());
  fs.mkdirSync(tempDir, { recursive: true });
  const videoPath = path.join(tempDir, 'recording.webm');

  console.log('🎬 Starting browser with video recording...\n');

  // Launch browser with video recording
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  
  const context = await browser.newContext({
    viewport: { width: CONFIG.width, height: CONFIG.height },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
    recordVideo: {
      dir: tempDir,
      size: { width: CONFIG.width, height: CONFIG.height }
    }
  });
  
  const page = await context.newPage();

  try {
    // Navigate to presentation
    console.log('📄 Loading penicillin presentation...');
    await page.goto(`${CONFIG.baseUrl}?videoExport=true`, { 
      waitUntil: 'networkidle',
      timeout: 60000 
    });
    await page.waitForTimeout(2000);
    
    console.log('✓ Page loaded\n');

    // Navigate through all slides
    for (let slide = 0; slide < CONFIG.totalSlides; slide++) {
      console.log(`📊 Slide ${slide + 1}/${CONFIG.totalSlides}: ${getSlideName(slide)}`);
      
      if (slide === 0) {
        // First slide - already on it, just wait
        await page.waitForTimeout(CONFIG.slideDisplayTime);
      } else {
        // Navigate to next slide
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(CONFIG.transitionTime);
        await page.waitForTimeout(CONFIG.slideDisplayTime);
      }
    }

    // Navigate to Thank You page
    console.log('\n🎯 Navigating to Thank You page...');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(1500);
    await page.waitForTimeout(5000); // Show Thank You page for 5 seconds

    console.log('\n✅ Recording complete!\n');

  } catch (error) {
    console.error('❌ Error during recording:', error.message);
  }

  // Close page and context to finalize video
  await page.close();
  await context.close();
  await browser.close();

  // Find the recorded video file
  const files = fs.readdirSync(tempDir);
  const webmFile = files.find(f => f.endsWith('.webm'));
  
  if (!webmFile) {
    console.error('❌ No video file found');
    return;
  }

  const recordedVideoPath = path.join(tempDir, webmFile);
  console.log(`📹 Raw video: ${recordedVideoPath}`);

  // Determine output path
  let outputDir;
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  
  if (saveToDesktop) {
    outputDir = path.join(os.homedir(), 'Desktop');
  } else {
    outputDir = path.join(process.cwd(), 'exports');
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const outputPath = path.join(outputDir, `penicillin-${resolution}-${timestamp}.mp4`);
  const outputPathWithMusic = path.join(outputDir, `penicillin-${resolution}-music-${timestamp}.mp4`);

  // Convert to MP4 with H.264
  console.log('\n🎞️ Converting to MP4 (H.264)...');
  try {
    execSync(`ffmpeg -y -i "${recordedVideoPath}" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart "${outputPath}"`, { stdio: 'inherit' });
    console.log(`\n✅ Video converted: ${outputPath}`);
  } catch (error) {
    console.error('❌ Failed to convert video:', error.message);
    return;
  }

  // Add background music if enabled
  if (!noMusic) {
    console.log('\n🎵 Adding royalty-free background music...');
    
    // Check for local music file first, then try to download
    const localMusicPaths = [
      path.join(process.cwd(), 'public', 'music', 'background.mp3'),
      path.join(process.cwd(), 'public', 'background-music.mp3'),
      path.join(process.cwd(), 'assets', 'background-music.mp3'),
    ];
    
    let musicPath = localMusicPaths.find(p => fs.existsSync(p));
    
    if (!musicPath) {
      // Generate a calm ambient background using ffmpeg's built-in tone generator
      console.log('🎼 Generating ambient background music...');
      musicPath = path.join(tempDir, 'background-music.mp3');
      
      try {
        // Create a layered ambient sound with sine waves (calm, inspiring feel)
        // Multiple frequencies create a rich, warm ambient pad
        execSync(`ffmpeg -y -f lavfi -i "sine=frequency=220:duration=120" -f lavfi -i "sine=frequency=330:duration=120" -f lavfi -i "sine=frequency=440:duration=120" -filter_complex "[0:a]volume=0.3[a0];[1:a]volume=0.2[a1];[2:a]volume=0.15[a2];[a0][a1][a2]amix=inputs=3:duration=longest,lowpass=f=2000,afade=t=in:st=0:d=4,afade=t=out:st=116:d=4[out]" -map "[out]" -c:a libmp3lame -b:a 192k "${musicPath}"`, { stdio: 'pipe' });
        console.log('✓ Ambient music generated');
      } catch (genErr) {
        console.log('⚠ Could not generate music, trying alternative...');
        // Fallback: simple white noise with heavy filtering for ambient effect
        try {
          execSync(`ffmpeg -y -f lavfi -i "anoisesrc=d=120:c=pink:a=0.1" -af "lowpass=f=500,highpass=f=100,afade=t=in:st=0:d=3,afade=t=out:st=117:d=3" -c:a libmp3lame -b:a 128k "${musicPath}"`, { stdio: 'pipe' });
          console.log('✓ Ambient background generated');
        } catch (e) {
          musicPath = null;
        }
      }
    } else {
      console.log(`✓ Using local music: ${musicPath}`);
    }
    
    if (musicPath) {
      try {
        // Get video duration
        const durationOutput = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${outputPath}"`, { encoding: 'utf8' });
        const duration = parseFloat(durationOutput.trim());
        
        console.log(`🎵 Mixing background music (video duration: ${Math.round(duration)}s)...`);
        
        // Mix audio with video - background music at 20% volume with fade in/out
        execSync(`ffmpeg -y -i "${outputPath}" -stream_loop -1 -i "${musicPath}" -filter_complex "[1:a]volume=0.20,afade=t=in:st=0:d=2,afade=t=out:st=${duration - 3}:d=3[bg];[bg]atrim=0:${duration}[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "${outputPathWithMusic}"`, { stdio: 'inherit' });
        
        // Remove version without music
        fs.unlinkSync(outputPath);
        
        console.log(`\n✅ Final video with music: ${outputPathWithMusic}`);
        console.log(`📐 Resolution: ${CONFIG.width}x${CONFIG.height} (${resolution.toUpperCase()})`);
        console.log(`🎵 Background music: Ambient instrumental`);
        
      } catch (error) {
        console.log(`⚠ Could not add music: ${error.message}`);
        console.log(`✅ Video without music: ${outputPath}`);
      }
    } else {
      console.log(`⚠ No music source available`);
      console.log(`✅ Video without music: ${outputPath}`);
    }
  } else {
    console.log(`\n✅ Final video: ${outputPath}`);
  }

  // Cleanup
  console.log('\n🧹 Cleaning up temporary files...');
  fs.rmSync(tempDir, { recursive: true, force: true });
  
  console.log('\n🎉 Export complete!');
}

// Run
exportVideo().catch(console.error);
