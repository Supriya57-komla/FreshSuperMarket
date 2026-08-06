import { spawn, execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import http from 'http';

const DESKTOP_PATH_ONEDRIVE = 'C:\\Users\\supri\\OneDrive\\Desktop\\Team_Cycle_World_Investor_Deck.pdf';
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

async function exportPdf() {
  console.log('🚀 Starting Team Cycle World PDF Export with Virtual Time Budget...');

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
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ];

  let browserPath = null;
  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      browserPath = p;
      break;
    }
  }

  if (!browserPath) {
    console.error(' Could not find Chrome or Edge browser executable.');
    if (viteProcess) viteProcess.kill();
    process.exit(1);
  }

  console.log(` Found browser at: ${browserPath}`);
  console.log(' Capturing 17 slides to PDF...');

  const cmd = `"${browserPath}" --headless --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=10000 --print-to-pdf="${DESKTOP_PATH_ONEDRIVE}" --no-pdf-header-footer "http://localhost:5173/?print=true"`;

  try {
    execSync(cmd, { stdio: 'inherit' });
    const stats = fs.statSync(DESKTOP_PATH_ONEDRIVE);
    console.log(` SUCCESS! 17-Page Investor PDF saved directly to Desktop:`);
    console.log(` Size: ${stats.size} bytes`);
    console.log(` File Path: ${DESKTOP_PATH_ONEDRIVE}`);
  } catch (err) {
    console.error(' Error generating PDF:', err.message);
  } finally {
    if (viteProcess) {
      viteProcess.kill();
    }
  }
}

exportPdf();
