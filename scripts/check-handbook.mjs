// Run after the production build to catch renamed anchors and missing exercises.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const built = path => readFileSync(new URL('../build/' + path, import.meta.url), 'utf8');
const content = slug => built(slug + 'index.html');
const home = content('');
const downloads = content('download/');
const sidebar = JSON.parse(readFileSync(new URL('../sidebars.generated.json', import.meta.url))).docsSidebar;
const pages = sidebar.flatMap(entry => typeof entry === 'string' ? [entry] : entry.items);
const lessons = ['quick-start', 'usage', 'screenshot', 'pin', 'raishot', 'recording', 'devices'];
const release = home.match(/releases\/download\/rust-v(\d+\.\d+\.\d+)\/eaclip-\1-windows-x64-setup\.exe/);
assert.ok(release, '首页没有可用的 Windows 正式版安装包');
const archive = release[0].replace('-setup.exe', '.zip');
for (const html of [home, downloads]) {
  assert.ok(html.includes(release[0]) && html.includes(archive), '下载入口版本不一致');
}
for (const id of pages) {
  const html = content(id === 'index' ? 'docs/' : 'docs/' + id + '/');
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, id);
  if (lessons.includes(id)) assert.match(html, /<figure[ >]/, id + ' 缺少互动练习，请检查章节锚点');
  if (id === 'quick-start' || id === 'install') assert.ok(html.includes(release[0]), id + ' 缺少安装包');
  if (id !== 'changelog') assert.doesNotMatch(html, /getquicker\.net|\bQuicker\b/i, id);
}
assert.ok(lessons.every(id => pages.includes(id)), '侧栏缺少带练习的教程');
assert.doesNotMatch(home + downloads, /getquicker\.net|\bQuicker\b/i);
console.log(`已核对 ${pages.length} 页手册、${lessons.length} 个练习和 v${release[1]} 的下载入口。`);
