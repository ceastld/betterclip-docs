import {useEffect, useState, type CSSProperties} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';
import Icon from '../components/Icon';
import Lesson from '../components/Lesson';
import {ClipboardDemo, CaptureDemo} from '../components/ProductDemo';
import {useDownloads} from '../useDownloads';
import styles from '../css/product.module.css';

const features = [
  {
    id: 'history', label: '剪贴板历史', icon: 'clipboard', color: '#246bf3',
    title: '复制了电话，地址还在',
    detail: <>点一下收件地址的输入框，按 <kbd>Ctrl</kbd> + <kbd>`</kbd> 打开历史，单击刚才的地址就能填回去。经常用的内容，点一下星标就能收藏。</>,
    to: 'usage', link: '查找与粘贴',
  },
  {
    id: 'capture', label: '截图标注', icon: 'crop', color: '#7951e5',
    title: '圈出重点，少解释几句',
    detail: <>从托盘选择「区域截图」，拖动鼠标框住要分享的区域。画好箭头或加上文字后，按 <kbd>Ctrl+C</kbd>  复制，回到聊天框按 <kbd>Ctrl+V</kbd> 粘贴。</>,
    to: 'screenshot', link: '截图、标注与长截图',
  },
  {
    id: 'pin', label: '屏幕贴图', icon: 'pin', color: '#ee8a21',
    title: '对着参考图，继续手头的工作',
    detail: <>框选后按鼠标中键，图片就会留在屏幕上方。你也可以复制一段文字，从托盘选择「剪贴板贴图」，把便签贴在窗口旁边。</>,
    to: 'pin', link: '贴图与管理',
  },
  {
    id: 'ocr', label: '文字识别', icon: 'ocr', color: '#059f85',
    title: '图片里的字，也能直接复制',
    detail: <>在工作台点「识别并复制」，框住屏幕上的文字。等识别完成，切到文档按 <kbd>Ctrl+V</kbd> 粘贴，核对数字和换行即可。</>,
    to: 'raishot', link: '识别与收藏文字',
  },
  {
    id: 'record', label: '录屏与 GIF', icon: 'record', color: '#ec536e',
    title: '把操作过程录下来',
    detail: <>想录讲解，先选 MP4，在「声音」中勾选「录制麦克风音频」。录完可以回放检查，或截取几秒做成 GIF。</>,
    to: 'recording', link: '录屏与导出 GIF',
  },
  {
    id: 'sync', label: '跨设备同步', icon: 'sync', color: '#168cc8',
    title: '这台电脑复制，另一台粘贴',
    detail: <>两台 Windows 电脑在同一局域网时，用配对码连接，就可以同步新复制的文字和图片。文件可以通过「设备互传」手动发送。</>,
    to: 'devices', link: '设备互传与同步',
  },
] as const;

function FeatureGuide() {
  const {hash} = useLocation();
  const feature = features.find(f => '#' + f.id === hash) ?? features[0];
  return (
    <section className={styles.features} aria-label="功能介绍">
      <nav aria-label="挑选功能" className={styles.tabs}>
        {features.map(({icon, label, color, id}) => (
          <Link key={id} id={id} to={'/#' + id} aria-current={feature.id === id ? 'true' : undefined}
            style={{'--tint': color} as CSSProperties}>
            <span><Icon name={icon} size={28}/></span>{label}
          </Link>
        ))}
      </nav>
      <div className={styles.feature} key={feature.id} style={{'--tint':feature.color} as CSSProperties}>
        <div>
          <h2>{feature.title}</h2>
          <p>{feature.detail}</p>
          <Link to={'/docs/' + feature.to}>{feature.link}<Icon name="right" size={18}/></Link>
        </div>
        <Lesson name={feature.id}/>
      </div>
    </section>
  );
}

function Hero() {
  const {version, setup, portable} = useDownloads();
  const [clicked, setClicked] = useState(false);
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={styles.heroInner}>
        <div className={styles.copy}>
          <h1 id="home-title">复制过的，<br/>随时<span className={styles.selected}>找回来<i/><i/><i/><i/>
            <svg viewBox="0 0 40 44" fill="#1f6bfa" aria-hidden="true">
              <path d="M4 4 35 22 21 25 15 39Z" stroke="white" strokeWidth="3" strokeLinejoin="round"/>
            </svg>
          </span></h1>
          <p className={styles.lead}>EaClip 是一款 Windows 剪贴板与截图工具。<br/>搜索复制历史，截图标注、贴图和录屏。</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={setup} onClick={() => setClicked(true)}><Icon name="windows"/>下载 Windows 版</a>
            <Link className={styles.secondary} to="/docs/quick-start"><Icon name="book"/>快速入门</Link>
          </div>
          <div className={styles.platform} aria-live="polite">
            {clicked ? <>下载没有开始？ <Link to="/download">查看其他下载方式</Link></> :
              <>{version && <><Link to="/docs/changelog">v{version}</Link><b>·</b></>}Windows 10 / 11 x64<b>·</b><a href={portable}>便携版 <Icon name="download" size={15}/></a></>}
          </div>
        </div>
        <div className={styles.showcase}>
          <div className={styles.app}><ClipboardDemo/></div>
          <div className={styles.shot}><CaptureDemo/></div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  useEffect(() => {
    const {hash, search} = window.location;
    if (['#名称对照', '#下载与反馈'].map(encodeURI).includes(hash.toUpperCase())) {
      window.location.replace('/docs/' + search + (hash === encodeURI('#下载与反馈') ? hash : ''));
    }
  }, []);
  return (
    <Layout title="Windows 剪贴板与截图工具" description="EaClip 帮你找回复制过的文字、图片和文件，支持收藏、截图标注、贴图、OCR 文字识别和录屏。下载 Windows 版，跟着练习完成第一次粘贴。">
      <main className={styles.product}>
        <Hero/>
        <FeatureGuide/>
        <section className={styles.starter}>
          <h2>第一次使用 EaClip？</h2>
          <p>连续复制两句话，试试把第一句粘贴回来。</p>
          <div className={styles.actions}>
            <Link className={styles.primary} to="/docs/quick-start">跟着练习 <Icon name="right"/></Link>
            <Link className={styles.secondary} to="/docs/">浏览使用手册</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
