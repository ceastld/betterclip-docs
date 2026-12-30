import {useLocation} from '@docusaurus/router';
import {releaseLabel} from '@site/src/releaseLabel';
import OriginalTOCItems from '@theme-original/TOCItems';
import type {Props} from '@theme/TOCItems';

export default function TOCItems(props: Props) {
  const {pathname} = useLocation();
  if (!/^\/docs\/changelog\/?$/.test(pathname)) return <OriginalTOCItems {...props} />;

  const toc = props.toc.map(item => item.level === 2 ? {...item, value: releaseLabel(item.value)} : item);
  return <OriginalTOCItems {...props} toc={toc} />;
}
