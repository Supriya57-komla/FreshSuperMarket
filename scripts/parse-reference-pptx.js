import fs from 'fs';
import zlib from 'zlib';

const buf = fs.readFileSync('C:\\Users\\supri\\Downloads\\Untitled presentation.pptx');
let eocd = buf.length - 22;
while (eocd > 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;

const cdOffset = buf.readUInt32LE(eocd + 16);
const cdCount = buf.readUInt16LE(eocd + 10);
let pos = cdOffset;
const slides = [];

for (let i = 0; i < cdCount; i++) {
  if (buf.readUInt32LE(pos) !== 0x02014b50) break;
  const method = buf.readUInt16LE(pos + 10);
  const compSize = buf.readUInt32LE(pos + 20);
  const nameLen = buf.readUInt16LE(pos + 28);
  const extraLen = buf.readUInt16LE(pos + 30);
  const commentLen = buf.readUInt16LE(pos + 32);
  const localHeaderOffset = buf.readUInt32LE(pos + 42);
  const fileName = buf.toString('utf8', pos + 46, pos + 46 + nameLen);

  if (fileName.startsWith('ppt/slides/slide') && fileName.endsWith('.xml')) {
    const localExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
    const localNameLen = buf.readUInt16LE(localHeaderOffset + 26);
    const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
    const compData = buf.slice(dataStart, dataStart + compSize);

    try {
      let uncomp = (method === 8) ? zlib.inflateRawSync(compData) : compData;
      const rawXml = uncomp.toString('utf8');
      const textMatches = [...rawXml.matchAll(/<a:t[^>]*>(.*?)<\/a:t>/g)].map(m => m[1]);
      const slideNum = parseInt(fileName.replace(/[^0-9]/g, ''));
      slides.push({
        num: slideNum,
        text: textMatches.join(' ')
      });
    } catch (e) {}
  }
  pos += 46 + nameLen + extraLen + commentLen;
}

slides.sort((a, b) => a.num - b.num);
console.log(`TOTAL SLIDES: ${slides.length}`);
slides.forEach(s => {
  const clean = s.text.replace(/\s+/g, ' ').trim();
  console.log(`Slide ${s.num}: ${clean.substring(0, 100)}...`);
});
