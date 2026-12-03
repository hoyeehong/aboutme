import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.cpSync(publicDir, distDir, { recursive: true });

// Emit folder index files so clean URLs (/about, /contact) work on pure static hosts too
for (const page of ['about', 'contact']) {
  const srcHtml = path.join(publicDir, `${page}.html`);
  if (fs.existsSync(srcHtml)) {
    const pageDir = path.join(distDir, page);
    fs.mkdirSync(pageDir, { recursive: true });
    fs.copyFileSync(srcHtml, path.join(pageDir, 'index.html'));
  }
}

console.log('Built static assets to dist/');
