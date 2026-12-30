import test from "node:test";
import assert from "node:assert/strict";
import {editChangelog, releaseDates} from "./edit-changelog.mjs";

const section = (v) => `## ${v}（2026-12-20）\n\n[版本说明](../release-notes/rust-v${v}.md) · [Release](https://example.org/${v}) · Windows x64\n\n- 正文 ${v}\n\n`;
const source = "# 更新记录\n\n" + section("0.32.23") + section("0.32.22") + "## 历史版本\n";
const history = [
  '# 更新日志',
  '## [EaClip 0.34.17](https://github.com/ceastld/eaclip/releases/tag/rust-v0.34.17)',
  '## 0.34.6 融合版（2026-12-26）',
  '[Release](https://github.com/ceastld/eaclip/releases/tag/fusion-v0.34.6)',
  '## 0.32.10（2026-12-09）',
  '[Release](https://github.com/ceastld/eaclip/releases/tag/rust-v0.32.10)',
  '## 更早版本',
].join('\n');
const releases = [
  {tag_name: 'rust-v0.34.17', published_at: '2026-12-29T23:37:50Z'},
  {tag_name: 'fusion-v0.34.6', published_at: '2026-12-26T15:59:59Z'},
  {tag_name: 'rust-v0.32.10', published_at: '2026-12-09T16:00:00Z'},
];
test('release dates use the published instant in Beijing, including historical corrections', () => {
  assert.deepEqual(releaseDates(history, releases), {
    '0.34.17': '2026-12-30', '0.34.6': '2026-12-26', '0.32.10': '2026-12-10',
  });
});
test('missing, mismatched or unpublished releases never get an invented date', () => {
  for (const change of [{draft: true}, {prerelease: true}, {published_at: null}, {tag_name: 'rust-v0.34.16'}]) {
    assert.throws(() => releaseDates(history, [{...releases[0], ...change}, ...releases.slice(1)]), /0\.34\.17/);
  }
  assert.throws(() => releaseDates(history.replace('EaClip 0.34.17', 'EaClip 0.34.18'), releases), /0\.34\.18/);
});
test("edits keep original links and adjacent versions, including future releases", () => {
  const edit = (v) => v === "0.32.22" ? "图解\n\n![说明](/img/example.png)" : null;
  const result = editChangelog(source.replaceAll("\n", "\r\n"), edit);
  assert.equal(result, source.replace("- 正文 0.32.22", edit("0.32.22")));
  assert.equal(editChangelog(result, edit), result);
  assert.equal(editChangelog(source, () => null), source);
});
test("fail before losing release metadata or injecting a new version", () => {
  assert.throws(() => editChangelog("## 0.32.22\n\nNew format", () => "新说明"));
  assert.throws(() => editChangelog(source, () => "## 9.9.9"));
});
test("skipped builds stay available below the release list without hiding notices", () => {
  const preface = "安装前请备份。\n\n0.32.9 是未公开发布的候选版本。\n\n";
  const result = editChangelog(source.replace("## 0.32.23", preface + "## 0.32.23"), () => null);
  assert.match(result, /安装前请备份/);
  assert.ok(result.indexOf("候选版本") > result.indexOf("历史版本"));
  assert.equal(editChangelog(result, () => null), result);
});

test("move all skipped releases below linked stable versions", () => {
  const notes = "融合版 0.34.2 为未公开发布的候选版本。\n\n0.34.7 未公开发布。";
  const release = "## [EaClip 0.34.8](https://github.com/ceastld/eaclip/releases/tag/rust-v0.34.8)";
  const result = editChangelog("# 更新日志\n\n" + notes + "\n\n" + release + "\n", () => null);
  assert.ok(result.includes(release));
  assert.ok(result.indexOf(notes) > result.indexOf(release));
  assert.equal(editChangelog(result, () => null), result);
});
