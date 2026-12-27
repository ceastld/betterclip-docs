import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from '../css/product.module.css';
import {siteLinks} from '../siteLinks';

export default function CommunityPage() {
  return (
    <Layout title="讨论与反馈" description="查找使用问题的解决办法，在 EaClip 社区分享经验，向开发者反馈故障与建议。">
      <main className={styles.innerPage}>
        <header>
          <h1>讨论与反馈</h1>
          <p>在 EaClip 社区交流使用经验。帖子公开可读，发帖和回复需要登录 Alinko 账号。</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={siteLinks.community}>浏览讨论</Link>
            <Link className={styles.secondary} href={siteLinks.newTopic}>发布帖子</Link>
          </div>
        </header>
        <div className={styles.info}>
          <section>
            <h2>使用求助</h2>
            <p>遇到快捷键没反应、程序无法启动或设备连不上，可以先按常见问题里的步骤排查。</p>
            <Link to="/docs/faq">查看常见问题</Link>
          </section>
          <section>
            <h2>报告故障</h2>
            <p>请附上 EaClip 和 Windows 版本、复现步骤及错误提示。公开截图或日志前请移除隐私内容。</p>
            <Link href={siteLinks.issues}>查看 GitHub Issues</Link>
          </section>
          <section>
            <h2>功能建议</h2>
            <p>说说你想完成的操作，哪里不方便，以及希望怎样改进。已有类似建议时可以在原讨论里补充。</p>
            <Link href={siteLinks.issues + '/new'}>提交功能建议</Link>
          </section>
        </div>
      </main>
    </Layout>
  );
}
