// Publie la charte avec des URL propres (sans .html) sur GitHub Pages :
//   /            → index.html          (copie de charte/charte.html)
//   /charte/     → charte/index.html   (idem)
// Usage (depuis le dossier Kizuna, après build.mjs) : node sources/publier.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'charte', 'charte.html'), 'utf8');
const withIcon = href => html.replace('<head>', `<head>\n<link rel="icon" href="${href}" type="image/svg+xml">`);
fs.writeFileSync(path.join(root, 'index.html'), withIcon('logos/kizuna-favicon.svg'));
fs.writeFileSync(path.join(root, 'charte', 'index.html'), withIcon('../logos/kizuna-favicon.svg'));
console.log('index.html et charte/index.html publiés');
