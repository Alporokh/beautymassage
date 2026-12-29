/* ============================================================
   Full rebuild: data/*.json -> content.js -> every generated page,
   then the checks. Used locally and by .github/workflows/build.yml
   (which runs it after every admin save).

   Not here: render-sitemap.js. It stamps today's date on every page, so run
   it only when pages are added or their texts really change.

   Run:  node tools/build.js
   ============================================================ */
const { execFileSync } = require('child_process');
const path = require('path');

const steps = [
  'render-advent.js',   // first: writes advent-site.js, whose hash every page carries
  'render.js',          // service pages (+ syncs data/*.json into content.js)
  'render-hub.js',
  'render-home.js',
  'render-contact.js',
  'render-blog.js',
  'render-404.js',
  'render-llms.js',
  'check.js',
];

for (const s of steps) {
  process.stdout.write(`> ${s}\n`);
  execFileSync(process.execPath, [path.join(__dirname, s)], { stdio: ['ignore', 'ignore', 'inherit'] });
}
console.log('build ok');
