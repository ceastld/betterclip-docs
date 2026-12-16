import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import {useEffect} from 'react';
import styles from '../css/product.module.css';
import {siteLinks} from '../siteLinks';

const features = [
  {
    title: '搜索剪贴板历史',
    description: '找回复制过的文字、图片和文件，按类型筛选记录。',
    to: '/docs/usage#剪贴板窗口',
  },
  {
    title: '收藏常用内容',
    description: '把常用片段移入收藏夹，随时搜索和粘贴。',
    to: '/docs/usage#收藏',
  },
  {
    title: '用快捷键粘贴',
    description: '用键盘打开面板、选择条目，把内容粘贴回当前应用。',
    to: '/docs/hotkeys',
  },
];

const legacyDocAnchors = ['#名称对照', '#下载与反馈'].map(encodeURI);

export default function HomePage() {
  const docs = useBaseUrl('/docs/');
  const preview = useBaseUrl('img/clipboard-panel.png');

  useEffect(() => {
    const {hash, search} = window.location;
    if (legacyDocAnchors.includes(hash.toUpperCase())) {
      window.location.replace(docs + search + hash);
    }
  }, [docs]);

  return (
    <Layout
      title="Windows 剪贴板管理器"
      description="eaclip 记录复制过的文字、图片和文件，支持搜索、快捷粘贴和收藏。下载 Windows 版，查看使用文档和社区讨论。">
      <main className={styles.product}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroCopy}>
            <h1 id="home-title">复制过的内容，<br />随手找回。</h1>
            <p className={styles.lead}>
              eaclip 是 Windows 剪贴板管理器。搜索复制记录，快速粘贴，把常用内容留在收藏里。
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={siteLinks.release}>下载 Windows 版</Link>
              <Link className={styles.secondary} to="/docs/">使用文档</Link>
              <Link className={styles.secondary} to="/community">讨论与反馈</Link>
            </div>
            <p className={styles.platform}>
              Windows 10 / 11 x64
              <span aria-hidden="true">·</span>
              <Link href={siteLinks.quickerAction}>通过 Quicker 安装</Link>
            </p>
          </div>
          <div className={styles.preview}>
            <img
              src={preview}
              alt="eaclip 剪贴板面板，顶部可搜索与筛选，下方列出复制过的示例内容"
              width="640"
              height="440"
              fetchPriority="high"
            />
          </div>
        </section>

        <section className={styles.featureGrid} aria-label="主要功能">
          {features.map(({title, description, to}) => (
            <Link key={to} className={styles.feature} to={to}>
              <h2>{title}<span aria-hidden="true">↗</span></h2>
              <p>{description}</p>
            </Link>
          ))}
        </section>
      </main>
    </Layout>
  );
}
