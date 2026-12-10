const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_ASSETS = path.join(ROOT_DIR, 'assets');
const OUT_DIR = path.join(ROOT_DIR, 'netlify-dist');
const OUT_ASSETS = path.join(OUT_DIR, 'assets');

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.cpSync(SRC_ASSETS, OUT_ASSETS, { recursive: true });

console.log(`Prepared Netlify publish directory at ${OUT_DIR}`);
