import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from '../css/product.module.css';
import {siteLinks} from '../siteLinks';

export default function CommunityPage() {
  return (
    <Layout
      title="讨论与反馈"
      description="浏览 eaclip 的使用讨论，发布使用问题、功能建议和 Bug 反馈。">
      <main className={styles.community}>
        <header className={styles.communityIntro}>
          <Link className={styles.backLink} to="/">← eaclip 首页</Link>
          <h1>讨论与反馈</h1>
          <p className={styles.lead}>在「剪贴板」的 Quicker 讨论区和其他用户交流。浏览帖子可以直接进入，发帖需要登录 Quicker。</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={siteLinks.quickerNewTopic}>在 Quicker 发帖</Link>
            <Link className={styles.secondary} href={siteLinks.quickerTopics}>浏览讨论</Link>
          </div>
        </header>

        <div className={styles.communityDetails}>
          <section>
            <h2>使用求助</h2>
            <p>说明你想完成什么，以及已经试过哪些方法。</p>
            <Link to="/docs/faq">查看常见问题</Link>
          </section>
          <section>
            <h2>功能建议</h2>
            <p>说说你在哪个场景下遇到了困难，希望怎么操作。</p>
          </section>
          <section>
            <h2>问题反馈</h2>
            <p>请附上 eaclip 版本、Windows 版本和复现步骤。公开截图前请遮住私人内容。</p>
            <Link href={siteLinks.issues}>查看 GitHub 问题跟踪</Link>
          </section>
        </div>
      </main>
    </Layout>
  );
}
