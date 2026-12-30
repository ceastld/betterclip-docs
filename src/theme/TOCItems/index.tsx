import {useLocation} from '@docusaurus/router';
import OriginalTOCItems from '@theme-original/TOCItems';
import type {Props} from '@theme/TOCItems';

export default function TOCItems(props: Props) {
  const {pathname} = useLocation();
  if (!/^\/docs\/changelog\/?$/.test(pathname)) return <OriginalTOCItems {...props} />;

  // 只精简版本目录的显示文字，沿用原有标题锚点和日期。
  const toc = props.toc.map(item => {
    if (item.level !== 2) return item;
    const value = item.value.replace(/^(?:EaClip\s+)?(\d+\.\d+\.\d+)(?:\s+融合版)?(?=（|$)/, '$1');
    return {...item, value};
  });
  return <OriginalTOCItems {...props} toc={toc} />;
}
