import puppeteer from 'puppeteer-core';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import http from 'http';

const DESKTOP_PATH_ONEDRIVE = 'C:\\Users\\supri\\OneDrive\\Desktop\\Team_Cycle_World_Investor_Deck.pdf';
const DESKTOP_PATH_STANDARD = 'C:\\Users\\supri\\Desktop\\Team_Cycle_World_Investor_Deck.pdf';
const PORT = 5173;

async function isServerRunning() {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${PORT}/?print=true`, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.end();
  });
}

async function exportPdfWithPuppeteer() {
  console.log('🚀 Starting Team Cycle World Puppeteer PDF Generation...');

  let viteProcess = null;
  const running = await isServerRunning();

  if (!running) {
    console.log(' Starting Vite dev server...');
    viteProcess = spawn('npx.cmd', ['vite'], {
      cwd: 'c:\\Users\\supri\\hello',
      shell: true,
      stdio: 'pipe',
    });

    let attempts = 0;
    while (attempts < 15) {
      await new Promise((r) => setTimeout(r, 1000));
      if (await isServerRunning()) break;
      attempts++;
    }
  }

  console.log(' Server is ready at http://localhost:5173/?print=true');

  const possiblePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];

  let browserPath = null;
  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      browserPath = p;
      break;
    }
  }

  try {
    const browser = await puppeteer.launch({
      executablePath: browserPath,
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });
    
    console.log(' Navigating to print view...');
    await page.goto(`http://localhost:5173/?print=true`, { waitUntil: 'networkidle0', timeout: 30000 });
    
    // Extra wait to ensure particles and images settle
    await new Promise((r) => setTimeout(r, 3000));

    console.log(' Generating 17-Page PDF document...');
    await page.pdf({
      path: DESKTOP_PATH_ONEDRIVE,
      width: '1920px',
      height: '1080px',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 }
    });

    await browser.close();

    const stdDir = path.dirname(DESKTOP_PATH_STANDARD);
    if (fs.existsSync(stdDir)) {
      fs.copyFileSync(DESKTOP_PATH_ONEDRIVE, DESKTOP_PATH_STANDARD);
    }

    const stats = fs.statSync(DESKTOP_PATH_ONEDRIVE);
    console.log(` SUCCESS! Premium 17-Page Investor PDF generated!`);
    console.log(` File Size: ${stats.size} bytes`);
    console.log(` Saved at: ${DESKTOP_PATH_ONEDRIVE}`);

  } catch (err) {
    console.error(' Error rendering PDF with Puppeteer:', err);
  } finally {
    if (viteProcess) {
      viteProcess.kill();
    }
  }
}

exportPdfWithPuppeteer();
