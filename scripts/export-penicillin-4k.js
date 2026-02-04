const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { execSync, spawnSync } = require('child_process');
const os = require('os');
const https = require('https');
const http = require('http');

// Configuration - 4K by default
const CONFIG = {
  width: 3840,  // 4K UHD
  height: 2160, // 4K UHD
  fps: 30,
  totalSlides: 7, // 7 sections for penicillin presentation
  slideDisplayTime: 6000, // 6 seconds per slide
  transitionTime: 1000,
  baseUrl: 'http://localhost:3000/penicillin'
};

// Royalty-free instrumental music from Pixabay (Creative Commons Zero)
const MUSIC_TRACKS = {
  // Section 0: Title - Inspiring orchestral opening
  0: {
    name: 'Inspiring Opening',
    url: 'https://cdn.pixabay.com/audio/2022/10/25/audio_946bc3eb95.mp3',
    mood: 'inspiring'
  },
  // Section 1: Problem - Dramatic/tense (pre-antibiotic darkness)
  1: {
    name: 'Dramatic Tension',
    url: 'https://cdn.pixabay.com/audio/2022/05/17/audio_407815a592.mp3',
    mood: 'dramatic'
  },
  // Section 2: Discovery - Wonder and curiosity
  2: {
    name: 'Discovery Wonder',
    url: 'https://cdn.pixabay.com/audio/2022/03/09/audio_c8c8a73467.mp3',
    mood: 'wonder'
  },
  // Section 3: Development - Building momentum/progress
  3: {
    name: 'Progress Building',
    url: 'https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3',
    mood: 'progress'
  },
  // Section 4: Breakthrough - Triumph and success
  4: {
    name: 'Breakthrough Triumph',
    url: 'https://cdn.pixabay.com/audio/2021/08/08/audio_0625c1539c.mp3',
    mood: 'triumphant'
  },
  // Section 5: Impact - Heroic/epic (WWII victory)
  5: {
    name: 'Heroic Impact',
    url: 'https://cdn.pixabay.com/audio/2022/02/07/audio_b9bd4170e4.mp3',
    mood: 'heroic'
  },
  // Section 6: Legacy - Reflective/emotional ending
  6: {
    name: 'Reflective Legacy',
    url: 'https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3',
    mood: 'reflective'
  },
  // CTA/Thank You - Uplifting closing
  cta: {
    name: 'Uplifting Close',
    url: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3',
    mood: 'uplifting'
  }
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
      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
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

async function exportVideo() {
  console.log('🎬 Starting Penicillin Presentation Video Export (4K + Music)...\n');
  console.log(`Resolution: ${CONFIG.width}x${CONFIG.height} (${resolution.toUpperCase()})`);
  console.log(`Frame Rate: ${CONFIG.fps} fps`);
  console.log(`Slides: ${CONFIG.totalSlides}`);
  console.log(`Time per slide: ${CONFIG.slideDisplayTime / 1000}s`);
  console.log(`Background Music: ${noMusic ? 'Disabled' : 'Enabled'}\n`);

  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  
  const context = await browser.newContext({
    viewport: { width: CONFIG.width, height: CONFIG.height },
    deviceScaleFactor: 1,
    colorScheme: 'dark'
  });
  
  const page = await context.newPage();

  // Create temp directory for frames and audio
  const tempDir = path.join(os.tmpdir(), 'penicillin-4k-export-' + Date.now());
  const audioDir = path.join(tempDir, 'audio');
  fs.mkdirSync(tempDir, { recursive: true });
  fs.mkdirSync(audioDir, { recursive: true });
  console.log(`📁 Temp directory: ${tempDir}\n`);

  let frameCount = 0;
  const audioSegments = []; // Track audio segments for each section

  // Helper to capture frames for a duration
  async function captureFrames(duration, description, sectionIndex = null) {
    const frames = Math.floor((duration / 1000) * CONFIG.fps);
    console.log(`  Capturing ${frames} frames for ${description}...`);
    
    const startFrame = frameCount;
    const endFrame = frameCount + frames;
    
    // Record audio segment info
    if (sectionIndex !== null && !noMusic) {
      audioSegments.push({
        section: sectionIndex,
        startFrame,
        endFrame,
        duration: duration / 1000,
        track: MUSIC_TRACKS[sectionIndex] || MUSIC_TRACKS.cta
      });
    }
    
    for (let i = 0; i < frames; i++) {
      const framePath = path.join(tempDir, `frame_${String(frameCount).padStart(6, '0')}.png`);
      await page.screenshot({ path: framePath, type: 'png' });
      frameCount++;
      
      // Show progress every 30 frames (1 second at 30fps)
      if (frameCount % 30 === 0) {
        process.stdout.write(`\r  Frame ${frameCount}...`);
      }
    }
    console.log('');
  }

  try {
    // Navigate to presentation in video export mode
    console.log('📄 Loading penicillin presentation in 4K...');
    await page.goto(`${CONFIG.baseUrl}?videoExport=true`, { 
      waitUntil: 'networkidle',
      timeout: 60000 
    });
    await page.waitForTimeout(3000); // Extra time for 4K rendering

    // Navigate through all slides
    for (let slide = 0; slide < CONFIG.totalSlides; slide++) {
      console.log(`\n📊 Slide ${slide + 1}/${CONFIG.totalSlides}: ${getSlideName(slide)}`);
      
      if (slide === 0) {
        // First slide - already on it
        await page.waitForTimeout(1000);
      } else {
        // Navigate to next slide
        await page.keyboard.press('ArrowRight');
        await page.waitForTimeout(CONFIG.transitionTime);
      }
      
      // Capture this slide
      await captureFrames(CONFIG.slideDisplayTime, `slide ${slide + 1}`, slide);
    }

    // Navigate to CTA page
    console.log('\n🎯 Navigating to Thank You page...');
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(2000);
    
    // Capture CTA page
    console.log('\n📞 Capturing Thank You page...');
    await captureFrames(6000, 'Thank You page', 'cta');

    console.log(`\n✅ Captured ${frameCount} total frames\n`);

    // Download audio tracks if music is enabled
    let audioFilePaths = {};
    if (!noMusic) {
      console.log('🎵 Downloading royalty-free background music...\n');
      
      for (const [key, track] of Object.entries(MUSIC_TRACKS)) {
        const audioPath = path.join(audioDir, `track_${key}.mp3`);
        try {
          console.log(`  Downloading ${track.name}...`);
          await downloadFile(track.url, audioPath);
          audioFilePaths[key] = audioPath;
          console.log(`  ✓ Downloaded ${track.name}`);
        } catch (error) {
          console.log(`  ⚠ Failed to download ${track.name}: ${error.message}`);
        }
      }
      console.log('');
    }

    // Determine output path
    let outputDir;
    let outputPath;
    let outputPathNoAudio;
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    
    if (saveToDesktop) {
      outputDir = path.join(os.homedir(), 'Desktop');
    } else {
      outputDir = path.join(process.cwd(), 'exports');
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    outputPathNoAudio = path.join(outputDir, `penicillin-${resolution}-${timestamp}-silent.mp4`);
    outputPath = path.join(outputDir, `penicillin-${resolution}-${timestamp}.mp4`);

    // Step 1: Create video from frames (no audio)
    console.log('🎞️ Creating video from frames...');
    const ffmpegVideoCmd = `ffmpeg -y -framerate ${CONFIG.fps} -i "${path.join(tempDir, 'frame_%06d.png')}" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart "${outputPathNoAudio}"`;
    
    console.log(`Running ffmpeg for video...\n`);
    execSync(ffmpegVideoCmd, { stdio: 'inherit' });

    // Step 2: Add background music if enabled
    if (!noMusic && Object.keys(audioFilePaths).length > 0) {
      console.log('\n🎵 Adding background music to video...');
      
      // Get video duration
      const videoDuration = frameCount / CONFIG.fps;
      
      // Create concatenated audio with proper segments
      const audioListPath = path.join(tempDir, 'audio_concat.txt');
      let audioListContent = '';
      
      // For simplicity, we'll use a single inspiring track that loops
      // This avoids complex audio splicing
      const mainTrackPath = audioFilePaths['0'] || audioFilePaths['cta'] || Object.values(audioFilePaths)[0];
      
      if (mainTrackPath && fs.existsSync(mainTrackPath)) {
        // Mix audio with video - lower volume for background music
        const ffmpegAudioCmd = `ffmpeg -y -i "${outputPathNoAudio}" -stream_loop -1 -i "${mainTrackPath}" -filter_complex "[1:a]volume=0.15,afade=t=in:st=0:d=3,afade=t=out:st=${videoDuration - 3}:d=3[bg];[bg]atrim=0:${videoDuration}[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "${outputPath}"`;
        
        console.log(`Adding background music with fade in/out...\n`);
        try {
          execSync(ffmpegAudioCmd, { stdio: 'inherit' });
          
          // Remove silent version if audio version succeeded
          fs.unlinkSync(outputPathNoAudio);
          console.log(`\n✅ Video with music exported to: ${outputPath}`);
        } catch (audioError) {
          console.log(`\n⚠ Failed to add audio, keeping silent version: ${outputPathNoAudio}`);
          outputPath = outputPathNoAudio;
        }
      } else {
        console.log('⚠ No audio tracks available, exporting without music');
        fs.renameSync(outputPathNoAudio, outputPath);
      }
    } else {
      fs.renameSync(outputPathNoAudio, outputPath);
    }

    console.log(`\n✅ Video exported to: ${outputPath}`);
    console.log(`📊 Total frames: ${frameCount}`);
    console.log(`⏱️ Duration: ~${Math.round(frameCount / CONFIG.fps)} seconds`);
    console.log(`📐 Resolution: ${CONFIG.width}x${CONFIG.height} (${resolution.toUpperCase()})`);
    if (!noMusic) {
      console.log(`🎵 Background music: Royalty-free instrumental (CC0)`);
    }

    // Cleanup temp directory
    console.log('\n🧹 Cleaning up temporary files...');
    fs.rmSync(tempDir, { recursive: true, force: true });

  } catch (error) {
    console.error('❌ Error during export:', error);
  } finally {
    await browser.close();
  }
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

// Run the export
console.log(`
╔═══════════════════════════════════════════════════════════╗
║  🧫 PENICILLIN PRESENTATION VIDEO EXPORT                  ║
║  4K Ultra HD with Royalty-Free Background Music           ║
╚═══════════════════════════════════════════════════════════╝
`);

exportVideo().catch(console.error);
