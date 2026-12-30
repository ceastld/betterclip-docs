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
const changelog = content('docs/changelog/');
const latest = changelog.match(/github\.com\/ceastld\/eaclip\/releases\/tag\/(rust-v\d+\.\d+\.\d+)["'\s>]/)?.[1];
const entries = [...changelog.matchAll(/<a\b[^>]*\btable-of-contents__link\b[^>]*>([^<]+)<\/a>/g)].map(m => m[1]);
const headings = [...changelog.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/gs)].map(m => m[1].replace(/<[^>]*>|\u200b/g, '').trim());
assert.equal(headings[0], release[1], '更新日志正文首个标题应为当前版本号');
for (const label of headings) {
  assert.doesNotMatch(label, /^EaClip\s+\d|^\d+\.\d+\.\d+\s+融合版/, '版本标题含重复名称');
  assert.ok(entries.includes(label), '更新日志目录与正文标题不一致 ' + label);
}
const source = readFileSync(new URL('../docs/changelog.md', import.meta.url), 'utf8');
for (const [, version, date] of source.matchAll(/^## (\d+\.\d+\.\d+)(?: 融合版)?(（\d{4}-\d{2}-\d{2}）)/gm)) {
  assert.ok(headings.includes(version + date), version + ' 的正文和目录应保留日期');
}
assert.equal(latest, 'rust-v' + release[1], '更新日志首个正式版和首页下载链接不一致');
if (process.env.RELEASE_TAG) assert.equal(latest, process.env.RELEASE_TAG, '更新日志未匹配本次发布标签');
const archive = release[0].replace('-setup.exe', '.zip');
for (const html of [home, downloads]) {
  assert.ok(html.includes(release[0]) && html.includes(archive), '下载入口版本不一致');
}
for (const id of pages) {
  const html = content(id === 'index' ? 'docs/' : 'docs/' + id + '/');
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, id);
  if (lessons.includes(id)) assert.match(html, /<figure[ >]/, id + ' 缺少互动练习，请检查章节锚点');
  if (id === 'quick-start' || id === 'install') assert.ok(html.includes(release[0]), id + ' 缺少安装包');
  // 收藏的 Windows 动作和 Mac 兼容性说明需要提及 Quicker。
  if (!['changelog', 'favorites', 'macos'].includes(id)) assert.doesNotMatch(html, /getquicker\.net|\bQuicker\b/i, id);
}
assert.ok(lessons.every(id => pages.includes(id)), '侧栏缺少带练习的教程');
assert.doesNotMatch(home + downloads, /getquicker\.net|\bQuicker\b/i);
console.log(`已核对 ${pages.length} 页手册、${lessons.length} 个练习和 v${release[1]} 的下载入口。`);
