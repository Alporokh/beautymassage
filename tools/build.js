/* ============================================================
   Full rebuild: data/*.json -> content.js -> every generated page,
   then the checks. Used locally and by .github/workflows/build.yml
   (which runs it after every admin save).

   Run:  node tools/build.js
   ============================================================ */
const { execFileSync } = require('child_process');
const path = require('path');

const steps = [
  'render.js',          // service pages (+ syncs data/*.json into content.js)
  'render-hub.js',
  'render-home.js',
  'render-contact.js',
  'render-404.js',
  'render-llms.js',
  'render-sitemap.js',
  'check.js',
];

for (const s of steps) {
  process.stdout.write(`> ${s}\n`);
  execFileSync(process.execPath, [path.join(__dirname, s)], { stdio: ['ignore', 'ignore', 'inherit'] });
}
console.log('build ok');
