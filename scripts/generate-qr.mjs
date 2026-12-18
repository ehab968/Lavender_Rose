import QRCode from 'qrcode';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const input = process.argv[2];
let url;
try {
  url = new URL(input);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Unsupported protocol');
} catch {
  console.error('Provide your deployed URL: npm run qr -- https://ehab968.github.io/Lavender_Rose/');
  process.exit(1);
}
const directory = path.resolve('qr-output');
await mkdir(directory, { recursive: true });
const options = { errorCorrectionLevel: 'M', margin: 4, width: 1600, color: { dark: '#211d26', light: '#ffffff' } };
await QRCode.toFile(path.join(directory, 'lavender-rose-qr.png'), url.href, options);
await QRCode.toFile(path.join(directory, 'lavender-rose-qr.svg'), url.href, { ...options, type: 'svg' });
console.log(`Saved PNG and SVG in ${directory}. Encoded URL: ${url.href}`);
