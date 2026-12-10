const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_ASSETS = path.join(ROOT_DIR, 'assets');
const OUT_DIR = path.join(ROOT_DIR, 'netlify-dist');
const OUT_ASSETS = path.join(OUT_DIR, 'assets');
const {
  renderHomepage,
  renderServicesPage,
  renderServiceCategoryPage,
  renderPricesPage,
  renderGalleryPage,
  renderAboutPage,
  renderHairStudioPage,
  renderBridalPlannerPage,
} = require('../src/templates/pages');
const { SERVICE_CATEGORIES } = require('../src/data/siteData');

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.cpSync(SRC_ASSETS, OUT_ASSETS, { recursive: true });

function writePage(route, html) {
  const pageDir = path.join(OUT_DIR, route);
  fs.mkdirSync(pageDir, { recursive: true });
  fs.writeFileSync(path.join(pageDir, 'index.html'), html);
}

fs.writeFileSync(path.join(OUT_DIR, 'index.html'), renderHomepage());
writePage('services', renderServicesPage());
writePage('prices', renderPricesPage());
writePage('faq', renderPricesPage());
writePage('gallery', renderGalleryPage());
writePage('about', renderAboutPage());
writePage('contact', renderAboutPage());
writePage('hair-studio', renderHairStudioPage());
writePage('bridal-planner', renderBridalPlannerPage());

for (const category of SERVICE_CATEGORIES) {
  writePage(`service/${category.slug}`, renderServiceCategoryPage(category.slug));
}

console.log(`Prepared Netlify static site at ${OUT_DIR}`);
