import { execSync } from 'child_process';
import fs from 'fs';

const url = 'https://chatgpt.com/s/p_6a73532f1cdc8191beddbbef66ba1241';
const browserPath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outputPath = 'c:\\Users\\supri\\hello\\chat-rendered.html';

console.log('Fetching shared ChatGPT content via headless Edge...');
execSync(`"${browserPath}" --headless --disable-gpu --dump-dom "${url}" > "${outputPath}"`);

const html = fs.readFileSync(outputPath, 'utf-8');
// Clean up html tags to extract text
const text = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                 .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                 .replace(/<[^>]+>/g, '\n')
                 .replace(/\n\s*\n/g, '\n')
                 .trim();

fs.writeFileSync('c:\\Users\\supri\\hello\\chat-extracted.txt', text);
console.log('Text extracted! Previewing first 2000 chars:');
console.log(text.substring(0, 2000));
