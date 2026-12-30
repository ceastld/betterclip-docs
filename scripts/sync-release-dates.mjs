import {readFileSync, writeFileSync} from 'node:fs';
import {releaseDates} from './edit-changelog.mjs';

// gh api --paginate --slurp emits an array of pages. Only store the calendar dates.
const pages = JSON.parse(readFileSync(0, 'utf8'));
const markdown = readFileSync(new URL('../docs/changelog.md', import.meta.url), 'utf8');
const dates = releaseDates(markdown, pages.flat());
writeFileSync(new URL('../src/releaseDates.generated.json', import.meta.url), JSON.stringify(dates, null, 2) + '\n');
console.log('已同步 ' + Object.keys(dates).length + ' 个正式版的北京时间发布日期。');
