import {Children, cloneElement, isValidElement, useEffect, useRef, useState, type ComponentProps, type ReactNode} from 'react';
import {useLocation, useHistory} from '@docusaurus/router';
import Heading from '@theme/MDXComponents/Heading';
import Icon, {type IconName} from './Icon';
import Lesson, {type LessonName} from './Lesson';
import {useDownloads} from '../useDownloads';
import {releaseLabel} from '../releaseLabel';
import styles from './GuideTools.module.css';

const relocated: Record<string, string[]> = {
  favorites: ['收藏', '从命令行打开文字收藏草稿'],
  cloud: ['云端收藏', '在浏览器里编辑', '查看云端存储统计'],
  devices: ['连接同账号设备', '局域网配对', '设备互传', 'windows-设备间剪贴板同步'],
  menu: ['超级菜单与文件菜单', '在剪贴板里浏览文件', '贴顶超级菜单', '打开--另存为窗口的目录跳转'],
};

export function usePreviousGuideLinks() {
  const {pathname, hash, search} = useLocation();
  const history = useHistory();
  useEffect(() => {
    if (!hash) return;
    const path = pathname.replace(/\/$/, '');
    let id: string;
    try { id = decodeURIComponent(hash.slice(1)).toLowerCase(); } catch { return; }
    if (path === '/docs/usage') {
      if (id === '贴顶晾衣绳') id = '贴顶超级菜单';
      const page = Object.keys(relocated).find(key => relocated[key].includes(id));
      if (page) history.replace('/docs/' + page + search + '#' + encodeURIComponent(id));
    } else if (path === '/docs/install' && id.startsWith('方式')) {
      const section = id.includes('便携') ? '便携包' : '独立安装包';
      history.replace(path + search + '#' + encodeURIComponent(section));
    } else if (path === '/docs/settings' && (id === '首页' || id === '快捷键与唤起')) {
      history.replace(path + search + '#' + encodeURIComponent(id === '首页' ? '工作台' : '动作与触发'));
    }
  }, [pathname, hash, search, history]);
}

export function PracticeQuote({children}: ComponentProps<'blockquote'>) {
  const source = useRef<HTMLDivElement>(null);
  const [result, setResult] = useState('');
  const {pathname} = useLocation();
  if (!/\/docs\/quick-start\/?$/.test(pathname)) return <blockquote>{children}</blockquote>;

  async function copy() {
    try {
      await navigator.clipboard.writeText(source.current!.innerText.trim());
      setResult('已复制');
    } catch {
      setResult('请手动复制');
    }
  }
  return (
    <div className={styles.example}>
      <div ref={source}>{children}</div>
      <button type="button" onClick={copy} aria-live="polite">
        <Icon name={result === '已复制' ? 'check' : 'copy'} size={17}/>{result || '复制'}
      </button>
    </div>
  );
}

const lessons: Record<string, LessonName> = {
  'quick-start/3-粘贴第一句': 'paste',
  'usage/剪贴板窗口': 'clipboard',
  'screenshot/截一张带箭头的图': 'capture',
  'pin/缩放调透明度和临时收起': 'pin',
  'raishot/复制屏幕上的文字': 'ocr',
  'recording/录一段操作': 'record',
  'devices/windows-设备间剪贴板同步': 'sync',
};

const subjects: Record<string, IconName> = {
  从这里开始: 'book', 剪贴板与收藏: 'clipboard', 截图与录屏: 'crop', 设置与帮助: 'folder', 下载与反馈: 'download',
};

function releaseHeading(child: ReactNode) {
  const link = isValidElement<{children?: ReactNode}>(child) ? child : null;
  const text = link ? link.props.children : child;
  const label = typeof text === 'string' && releaseLabel(text);
  if (!label) return child;
  const {version, date} = label;
  return <>
    {link ? cloneElement(link, {}, version) : version}
    {date && <time dateTime={date} title="发布日期（北京时间）">{date}</time>}
  </>;
}

export function GuideHeading(props: ComponentProps<'h2'>) {
  const {pathname} = useLocation();
  const page = pathname.replace(/\/$/, '').split('/').pop();
  const {setup} = useDownloads();
  const icon = page === 'docs' ? subjects[props.id ?? ''] : undefined;
  const lesson = lessons[page + '/' + props.id];
  return <>
    <Heading as="h2" {...props}>
      {icon && <Icon name={icon} size={23}/>}
      {page === 'changelog' ? Children.map(props.children, releaseHeading) : props.children}
    </Heading>
    {((page === 'quick-start' && props.id === '1-打开剪贴板') || (page === 'install' && props.id === '独立安装包')) &&
      <a className={styles.download} href={setup}><Icon name="windows" size={17}/>下载 Windows 安装包</a>}
    {lesson && <Lesson name={lesson}/>}
  </>;
}
