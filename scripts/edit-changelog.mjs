const beijingDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
});

// Match the actual tag in each section, including the older fusion releases.
export function releaseDates(markdown, releases) {
  const published = new Map(releases
    .filter(r => !r.draft && !r.prerelease && r.published_at)
    .map(r => [r.tag_name, r.published_at]));
  const dates = {};
  for (const section of markdown.split(/^## /m).slice(1)) {
    const version = section.match(/^(?:\[EaClip )?(\d+\.\d+\.\d+)(?=[\]（\s]|$)/)?.[1];
    if (!version) continue;
    const tag = section.match(/\]\(https:\/\/github\.com\/ceastld\/eaclip\/releases\/tag\/((?:rust|fusion)-v\d+\.\d+\.\d+)\)/)?.[1];
    const timestamp = published.get(tag);
    if (!timestamp || !tag.endsWith('-v' + version)) {
      throw new Error('Missing published GitHub Release for ' + version);
    }
    dates[version] = beijingDate.format(new Date(timestamp));
  }
  if (!Object.keys(dates).length) throw new Error('No releases in changelog');
  return dates;
}

/** Keep the release order, date, download links and platform from eaclip.
 * Only the prose of published versions can be replaced by a site editor.
 */
export function editChangelog(markdown, readEdit) {
  const sections = markdown.replaceAll("\r\n", "\n").split(/(?=^## )/m);
  // Direct readers to the latest changes before explaining skipped builds.
  const candidates = sections[0].match(/^(?:融合版 )?\d+\.\d+\.\d+.*未公开发布.*$/gm);
  if (candidates && sections.length > 1) {
    for (const note of candidates) sections[0] = sections[0].replace(note, "");
    sections.push("\n### 跳过的版本号\n\n" + candidates.join("\n\n") + "\n");
  }
  sections[0] = sections[0].replace(
    /^只列出在 \[ceastld\/eaclip\].*每版完整说明见对应 Release 页面。$/m,
    "打开 **关于与更新** 查看当前版本和检查更新，或[下载最新版](https://github.com/ceastld/eaclip/releases/latest)。",
  );
  return sections.map((section) => {
    const version = section.match(/^## (\d+\.\d+\.\d+)(?=[（\s]|$)/)?.[1];
    if (!version) return section;
    const edit = readEdit(version)?.trim();
    if (!edit) return section;
    const header = section.match(/^## .+\n+\[版本说明\].+\[Release\].+\n/);
    if (!header || /^#{1,2} /m.test(edit)) {
      throw new Error(`Check the release header and updates/${version}.md (use ### or smaller headings).`);
    }
    return header[0] + "\n" + edit + "\n\n";
  }).join("");
}
