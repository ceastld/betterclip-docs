// 目录和正文共用显示名称，标题锚点仍由原始 Markdown 生成。
export function releaseLabel(text: string) {
  return text.replace(/^(?:EaClip\s+)?(\d+\.\d+\.\d+)(?:\s+融合版)?(?=（|$)/, '$1');
}
