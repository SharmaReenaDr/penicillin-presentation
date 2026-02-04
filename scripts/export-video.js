#!/usr/bin/env node

/**
 * Scientific Webflow - Video Export Script
 * 
 * Generates high-quality MP4 video exports of presentations
 * Usage: npm run export:video [options]
 * 
 * Options:
 *   --resolution <1080p|4K|vertical>  Output resolution (default: 1080p)
 *   --output <path>                   Output directory (default: exports/)
 *   --desktop                         Also copy to Desktop
 */

const { execSync, spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

// Configuration
const CONFIG = {
  resolutions: {
    '1080p': { width: 1920, height: 1080, name: 'horizontal-1080p' },
    '4K': { width: 3840, height: 2160, name: 'horizontal-4K' },
    'vertical': { width: 1080, height: 1920, name: 'vertical-1080x1920' },
  },
  defaultResolution: '1080p',
  outputDir: 'exports',
  serverPort: 3000,
  framerate: 60,
  duration: 120, // seconds - adjust based on presentation length
};

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    resolution: CONFIG.defaultResolution,
    output: CONFIG.outputDir,
    copyToDesktop: false,
  };

  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--resolution':
        options.resolution = args[++i];
        break;
      case '--output':
        options.output = args[++i];
        break;
      case '--desktop':
        options.copyToDesktop = true;
        break;
      case '--help':
        printHelp();
        process.exit(0);
    }
  }

  return options;
}

function printHelp() {
  console.log(`
Scientific Webflow - Video Export

Usage: npm run export:video [options]

Options:
  --resolution <type>   Output resolution: 1080p, 4K, or vertical (default: 1080p)
  --output <path>       Output directory (default: exports/)
  --desktop             Copy output to Desktop
  --help                Show this help message

Examples:
  npm run export:video
  npm run export:video -- --resolution 4K --desktop
  npm run export:video -- --resolution vertical
`);
}

function ensureDirectory(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function getTimestamp() {
  const now = new Date();
  return now.toISOString().slice(0, 19).replace(/[:-]/g, '').replace('T', '-');
}

function checkDependencies() {
  const deps = ['ffmpeg'];
  const missing = [];

  for (const dep of deps) {
    try {
      execSync(`which ${dep}`, { stdio: 'ignore' });
    } catch {
      missing.push(dep);
    }
  }

  if (missing.length > 0) {
    console.error('❌ Missing required dependencies:', missing.join(', '));
    console.log('\nInstall with:');
    console.log('  brew install ffmpeg');
    process.exit(1);
  }
}

async function waitForServer(port, timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const http = require('http');
      await new Promise((resolve, reject) => {
        const req = http.get(`http://localhost:${port}`, (res) => {
          resolve(res);
        });
        req.on('error', reject);
        req.setTimeout(1000, () => {
          req.destroy();
          reject(new Error('timeout'));
        });
      });
      return true;
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  return false;
}

async function exportVideo(options) {
  const resConfig = CONFIG.resolutions[options.resolution];
  if (!resConfig) {
    console.error(`❌ Invalid resolution: ${options.resolution}`);
    console.log('Valid options: 1080p, 4K, vertical');
    process.exit(1);
  }

  console.log('\n🎬 Scientific Webflow - Video Export\n');
  console.log(`Resolution: ${resConfig.width}x${resConfig.height}`);
  console.log(`Frame rate: ${CONFIG.framerate}fps`);
  console.log(`Output: ${options.output}/\n`);

  // Check dependencies
  checkDependencies();

  // Ensure output directory exists
  const projectRoot = path.join(__dirname, '..');
  const outputDir = path.join(projectRoot, options.output);
  ensureDirectory(outputDir);

  const timestamp = getTimestamp();
  const filename = `scientific-webflow-${resConfig.name}-${timestamp}.mp4`;
  const outputPath = path.join(outputDir, filename);

  console.log('📦 Building production version...');
  
  try {
    // Build the project
    execSync('pnpm build', { cwd: projectRoot, stdio: 'inherit' });
  } catch (error) {
    console.error('❌ Build failed');
    process.exit(1);
  }

  console.log('\n🚀 Starting server...');
  
  // Start the production server
  const server = spawn('pnpm', ['start'], {
    cwd: projectRoot,
    stdio: 'pipe',
    detached: true,
  });

  let serverPid = server.pid;

  try {
    // Wait for server to be ready
    const serverReady = await waitForServer(CONFIG.serverPort);
    if (!serverReady) {
      throw new Error('Server failed to start');
    }

    console.log('✅ Server ready\n');
    console.log('🎥 Recording presentation...');
    console.log('   This uses Playwright to capture the presentation.\n');

    // Use Playwright for headless browser capture
    // If Playwright is not installed, provide instructions
    try {
      execSync('npx playwright --version', { stdio: 'ignore' });
    } catch {
      console.log('📦 Installing Playwright...');
      execSync('npm install -D playwright', { cwd: projectRoot, stdio: 'inherit' });
      execSync('npx playwright install chromium', { cwd: projectRoot, stdio: 'inherit' });
    }

    // Create a temporary recording script
    const recordScript = `
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  console.log('🚀 Launching browser...');
  
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: ${resConfig.width}, height: ${resConfig.height} },
    recordVideo: {
      dir: '${outputDir.replace(/\\/g, '\\\\')}',
      size: { width: ${resConfig.width}, height: ${resConfig.height} },
    },
  });

  const page = await context.newPage();
  
  // Navigate directly to presentation mode using videoExport parameter
  console.log('📄 Loading presentation in video export mode...');
  await page.goto('http://localhost:${CONFIG.serverPort}/?videoExport=true', {
    waitUntil: 'networkidle',
  });

  // Wait for presentation to fully load
  await page.waitForTimeout(3000);
  console.log('✅ Presentation loaded');

  // Navigate through all 8 sections
  const sectionCount = 8;
  console.log('🎬 Recording ' + sectionCount + ' sections...');
  
  for (let i = 0; i < sectionCount; i++) {
    console.log('  Section ' + (i + 1) + '/' + sectionCount);
    
    // Wait on each section for animations and content to display
    await page.waitForTimeout(6000);
    
    // Press right arrow to go to next section (except on last)
    if (i < sectionCount - 1) {
      await page.keyboard.press('ArrowRight');
      // Wait for slide transition animation
      await page.waitForTimeout(800);
    }
  }

  // Wait on final section (Authors)
  await page.waitForTimeout(4000);
  
  // Navigate to CTA/Thank You page
  console.log('  Moving to Thank You page...');
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(5000);

  console.log('✅ Recording complete');

  // Close and save
  await context.close();
  await browser.close();
})();
`;

    const scriptPath = path.join(outputDir, '_record.js');
    fs.writeFileSync(scriptPath, recordScript);

    // Run the recording script
    execSync(`node "${scriptPath}"`, { cwd: projectRoot, stdio: 'inherit' });

    // Find the recorded video and convert to MP4 with H.264
    const webmFiles = fs.readdirSync(outputDir).filter(f => f.endsWith('.webm'));
    if (webmFiles.length > 0) {
      const webmPath = path.join(outputDir, webmFiles[webmFiles.length - 1]);
      
      console.log('\n🔄 Converting to H.264 MP4...');
      
      // Convert to high-quality MP4
      execSync(`ffmpeg -y -i "${webmPath}" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -movflags +faststart "${outputPath}"`, {
        stdio: 'inherit',
      });

      // Clean up WebM and temp files
      fs.unlinkSync(webmPath);
      fs.unlinkSync(scriptPath);

      console.log(`\n✅ Video exported successfully!`);
      console.log(`\n📁 Output: ${outputPath}`);

      // Copy to Desktop if requested
      if (options.copyToDesktop) {
        const desktopPath = path.join(os.homedir(), 'Desktop', filename);
        fs.copyFileSync(outputPath, desktopPath);
        console.log(`📁 Desktop: ${desktopPath}`);
      }

      // Print copy command for convenience
      const desktopPath = path.join(os.homedir(), 'Desktop', filename);
      console.log(`\n📋 Copy to Desktop:\n   cp "${outputPath}" "${desktopPath}"`);

    } else {
      console.error('❌ No recording found');
    }

  } finally {
    // Stop the server
    if (serverPid) {
      try {
        process.kill(-serverPid, 'SIGTERM');
      } catch {
        // Server may have already stopped
      }
    }
  }
}

// Run
const options = parseArgs();
exportVideo(options).catch((err) => {
  console.error('❌ Export failed:', err.message);
  process.exit(1);
});
