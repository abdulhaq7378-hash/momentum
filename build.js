// Builds the live file (index.html, next to this script) from the files in source/.
// Run:  node build.js
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, 'source');
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8').replace(/\r\n/g, '\n');
function between(h, start, end, what) {
  const a = h.indexOf(start), b = h.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error('build: could not find ' + what);
  return [a, b];
}
function build() {
  const css = read('styles.css') + '\n' + read('m3.css');
  const js = read('app.js') + '\n' + read('m3.js');
  if (/<\/script/i.test(js)) throw new Error('build: the JavaScript contains "</script", which would cut the page off');
  const page = read('index.html');
  const [p0, p1] = between(page, '<div id="approot">', '<!--/approot-->', '#approot in source/index.html');
  const root = page.slice(p0, p1 + '<!--/approot-->'.length);
  let h = read('template.html');
  let [a, b] = between(h, '<style id="appcss">', '</style></head>', 'the style block');
  h = h.slice(0, a + '<style id="appcss">'.length) + '\n' + css + '\n' + h.slice(b);
  [a, b] = between(h, '<div id="approot">', '<script id="MST"', '#approot in the template');
  h = h.slice(0, a) + root + h.slice(b);
  [a, b] = between(h, '<script id="appjs">', '</script>', 'the script block');
  h = h.slice(0, a + '<script id="appjs">'.length) + '\n' + js + '\n' + h.slice(b);
  return h.replace(/family=Fraunces[^"]*/, 'family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap')
          .replace('content="#f5cf3d"', 'content="#030303"');
}
module.exports = build;
if (require.main === module) {
  const h = build();
  fs.writeFileSync(path.join(__dirname, 'index.html'), h);
  console.log('Built index.html (' + Math.round(h.length / 1024) + ' KB)');
}
