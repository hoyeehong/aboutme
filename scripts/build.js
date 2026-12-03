import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const distDir = path.join(rootDir, 'dist');
const basePath = (process.env.PAGES_BASE_PATH ?? '').replace(/\/$/, '');

fs.rmSync(distDir, { recursive: true, force: true });
fs.cpSync(publicDir, distDir, { recursive: true });

for (const page of ['index', 'about', 'contact']) {
  const output = path.join(distDir, `${page}.html`);
  const html = fs.readFileSync(output, 'utf8').replace(
    /(\b(?:href|src)="\/(?!\/))/g,
    attribute => attribute.slice(0, -1) + basePath + '/'
  );
  fs.writeFileSync(output, html);

  // Emit folder index files for the clean routes on static hosts.
  if (page !== 'index') {
    const pageDir = path.join(distDir, page);
    fs.mkdirSync(pageDir, { recursive: true });
    fs.writeFileSync(path.join(pageDir, 'index.html'), html);
  }
}

console.log('Built static assets to dist/');
