import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Icon from '../components/Icon';
import {siteLinks} from '../siteLinks';
import {useDownloads} from '../useDownloads';
import styles from '../css/product.module.css';

export default function DownloadPage() {
  const {version, setup, portable} = useDownloads();
  return (
    <Layout title="下载 EaClip" description="下载 Windows x64 安装包与便携版，查看安装和升级说明。">
      <main className={styles.innerPage}>
        <header>
          <img src="/img/eaclip.svg" width="76" height="76" alt=""/>
          <h1>下载 EaClip</h1>
          <p>Windows 10 / 11 x64 {version && <Link to="/docs/changelog"> · v{version}</Link>}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={setup}><Icon name="windows"/>下载安装包</a>
            <a className={styles.secondary} href={portable}><Icon name="download"/>下载便携版</a>
          </div>
          <p className={styles.platform}><Link href={siteLinks.mirror}>国内镜像</Link><b>·</b><Link href={siteLinks.release}>GitHub 下载与校验文件</Link></p>
        </header>
        <div className={styles.info}>
          <section>
            <h2>第一次安装</h2>
            <p>双击下载的 <code>-setup.exe</code> 安装包，完成后从开始菜单打开 EaClip，点击工作台左侧的「剪贴板」。</p>
            <Link to="/docs/quick-start">试试第一次粘贴 <Icon name="right" size={17}/></Link>
          </section>
          <section>
            <h2>解压使用</h2>
            <p>右键 ZIP 选择「全部解压」，在解压后的文件夹里运行 <code>cliphost-app.exe</code>，保留同目录的其他文件。</p>
            <Link to="/docs/install#便携包">便携版说明 <Icon name="right" size={17}/></Link>
          </section>
          <section>
            <h2>从旧版升级</h2>
            <p>从 0.32.x 或早期预览版升级，请先退出旧版，使用新版安装包。历史、收藏和截图偏好会保留。</p>
            <Link to="/docs/install#升级">查看升级步骤 <Icon name="right" size={17}/></Link>
          </section>
        </div>
      </main>
    </Layout>
  );
}
