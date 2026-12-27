import {useState, useEffect} from 'react';
import Icon from './Icon';
import {CaptureDemo, ClipboardDemo} from './ProductDemo';
import styles from './GuideTools.module.css';

function PasteExercise({address}: {address: boolean}) {
  const [selection, setSelection] = useState('');
  const choices = address ? ['138 0000 0000', '桃花路 12 号'] : ['地点在一号会议室', '明天下午三点开会'];
  return (
    <figure className={styles.practice}>
      <figcaption>{address ? '试一试 · 把地址填回表单' : '试一试 · 选出先复制的那句话'}</figcaption>
      <div className={styles.exercise}>
        <div>
          <strong><Icon name="clipboard" size={16}/> 剪贴板历史</strong>
          {choices.map(text => <button type="button" key={text} aria-pressed={text === selection}
            onClick={() => setSelection(text)}>{text}</button>)}
        </div>
        <div>
          <strong><Icon name="pen" size={16}/> {address ? '收件地址' : '记事本'}</strong>
          <p aria-live="polite">{selection || '等待粘贴…'}</p>
        </div>
      </div>
      <div role="status">{selection ? selection === choices[1] ? '选对了！先复制的内容排在第二行。' : '这是最后复制的内容。再试试下面那条。' : '网页演示不会改变系统剪贴板。'}</div>
    </figure>
  );
}

function PinExercise() {
  const [opacity, setOpacity] = useState(90);
  return (
    <figure className={styles.practice}>
      <figcaption>拖动滑块，看看贴图下方的文字</figcaption>
      <div className={styles.pin}>
        <div>周三下午两点<br/>三楼会议室</div>
        <img alt="示例贴图" src="/img/cabin.webp" style={{opacity: opacity / 100}}/>
      </div>
      <label>不透明度 <input type="range" min="10" max="100" value={opacity}
        onChange={event => setOpacity(Number(event.target.value))}/>{opacity}%</label>
    </figure>
  );
}

function RecordingExercise() {
  const [phase, setPhase] = useState<'ready' | 'recording' | 'paused' | 'done'>('ready');
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (phase !== 'recording') return;
    const timer = window.setInterval(() => setSeconds(time => time + 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase]);
  const active = phase === 'recording' || phase === 'paused';
  return (
    <figure className={styles.practice}>
      <figcaption>录屏控制条练习 · 不会录制屏幕</figcaption>
      <div className={styles.controls}>
        <time>{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</time>
        {phase === 'done' ? <button type="button" onClick={() => {setSeconds(0); setPhase('ready');}}>
          <Icon name="reset" size={17}/>重试
        </button> : <>
          <button type="button" onClick={() => setPhase(active ? 'done' : 'recording')}>
            <i className={active ? styles.stop : ''}/>{active ? '停止' : '开始'}
          </button>
          <button type="button" disabled={!active} onClick={() => setPhase(phase === 'paused' ? 'recording' : 'paused')}>
            <Icon name={phase === 'paused' ? 'play' : 'pause'} size={16}/>{phase === 'paused' ? '继续' : '暂停'}
          </button>
        </>}
      </div>
      <div role="status">{{
        ready: '选好区域后，点红色圆形按钮开始。',
        recording: '计时中。可以暂停，或点红色方块结束。',
        paused: '已暂停。点继续后，计时会接着走。',
        done: '练习完成。实际录屏停止后，按 Ctrl+S 另存视频。',
      }[phase]}</div>
    </figure>
  );
}

function OcrExercise() {
  const [reveal, setReveal] = useState(false);
  return (
    <figure className={styles.practice}>
      <figcaption>用「识别并复制」框住下面的入住信息</figcaption>
      <div className={styles.ticket}>
        <img src="/img/cabin.webp" alt="" width="104" height="86"/>
        <div>湖畔小屋<br/>入住时间 15:00<br/>房间号 A108</div>
      </div>
      <button className={styles.answer} type="button" aria-expanded={reveal} onClick={() => setReveal(!reveal)}>
        {reveal ? '收起对照文本' : '查看对照文本'}<Icon name="chevron" size={15}/>
      </button>
      {reveal && <div className={styles.original}>湖畔小屋<br/>入住时间 15:00<br/>房间号 A108</div>}
    </figure>
  );
}

function DeviceExercise() {
  const [sync, setSync] = useState(true);
  return (
    <figure className={styles.practice}>
      <figcaption>配对后的两台电脑 · 文本同步示例</figcaption>
      <div className={styles.devices}>
        <div><Icon name="clipboard"/>明天九点见</div>
        <Icon name="right"/>
        <div><Icon name="clipboard"/>{sync ? '明天九点见' : '保留原内容'}</div>
      </div>
      <label><input type="checkbox" checked={sync} onChange={() => setSync(!sync)}/>剪贴板同步</label>
      <div role="status">{sync ? '新复制的文字会同步到对方。' : '暂停自动同步后，仍可手动互传。'}</div>
    </figure>
  );
}

export type LessonName = 'history' | 'capture' | 'pin' | 'ocr' | 'record' | 'sync' | 'paste' | 'clipboard';

export default function Lesson({name}: {name: LessonName}) {
  switch (name) {
    case 'paste':
    case 'history': return <PasteExercise address={name === 'history'}/>;
    case 'capture': return <figure className={styles.practice}>
      <figcaption>点一下工具，试试添加箭头、矩形或文字</figcaption>
      <div className={styles.photo}><CaptureDemo/></div>
    </figure>;
    case 'clipboard': return <figure className={styles.practice}>
      <figcaption>示例窗口 · 试试搜索「图片」或点击星标收藏</figcaption>
      <div className={styles.panel}><ClipboardDemo/></div>
    </figure>;
    case 'pin': return <PinExercise/>;
    case 'ocr': return <OcrExercise/>;
    case 'record': return <RecordingExercise/>;
    case 'sync': return <DeviceExercise/>;
  }
}
