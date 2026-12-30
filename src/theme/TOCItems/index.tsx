import {useLocation} from '@docusaurus/router';
import {releaseLabel} from '@site/src/releaseLabel';
import OriginalTOCItems from '@theme-original/TOCItems';
import type {Props} from '@theme/TOCItems';

export default function TOCItems(props: Props) {
  const {pathname} = useLocation();
  if (!/^\/docs\/changelog\/?$/.test(pathname)) return <OriginalTOCItems {...props} />;

  const toc = props.toc.map(item => {
    const label = item.level === 2 && releaseLabel(item.value);
    if (!label) return item;
    const {version, date} = label;
    // Docusaurus renders this value as HTML. Both fields are restricted to numeric formats.
    const value = date ? version + ' <time datetime="' + date + '">' + date + '</time>' : version;
    return {...item, value};
  });
  return <OriginalTOCItems {...props} toc={toc} />;
}
