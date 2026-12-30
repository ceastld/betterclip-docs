import releaseDates from './releaseDates.generated.json';

const dates: Record<string, string> = releaseDates;

// 保留 Markdown 生成的锚点。正式发布日期以 GitHub 为准，试构建时不预填日期。
export function releaseLabel(text: string) {
  const version = text.match(/^(?:EaClip\s+)?(\d+\.\d+\.\d+)(?:\s+融合版)?(?:（\d{4}-\d{2}-\d{2}）)?$/)?.[1];
  if (!version) return undefined;
  const date = dates[version];
  return {version, date: date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined};
}
