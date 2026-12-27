import {useState} from 'react';
import Icon, {type IconName} from './Icon';
import styles from './ProductDemo.module.css';

const samples = [
  {icon: 'text', label: '明天下午三点开会', type: '文本', color: '#1765ef'},
  {icon: 'link', label: 'https://alinko.cc', type: '网址', color: '#7b50dd'},
  {icon: 'image', label: '湖边小屋.png', type: '图片', color: '#159974'},
  {icon: 'folder', label: '旅行计划.pdf', type: '文件', color: '#e48610'},
] as const;

export function ClipboardDemo() {
  const [favorites, setFavorites] = useState<string[]>([samples[0].label]);
  const [onlyStars, setOnlyStars] = useState(false);
  const [query, setQuery] = useState('');
  const [pasted, setPasted] = useState('');
  const results = samples.filter(({label, type}) =>
    (!onlyStars || favorites.includes(label)) && (label + type).toLowerCase().includes(query.toLowerCase().trim()));
  function changeView(value: boolean) {
    setOnlyStars(value);
    setQuery('');
    setPasted('');
  }
  return (
    <section className={styles.clipboard} aria-label="剪贴板示例，仅含演示数据">
      <div className={styles.top}>
        <button type="button" aria-pressed={!onlyStars} onClick={() => changeView(false)}><Icon name="clipboard"/>剪贴板</button>
        <button type="button" aria-pressed={onlyStars} onClick={() => changeView(true)}><Icon name="star"/>收藏</button>
        <span className={styles.keys}><kbd>Ctrl</kbd> {onlyStars && <><span>+</span> <kbd>Shift</kbd></>} + <kbd>`</kbd></span>
      </div>
      <label className={styles.search}>
        <Icon name="search"/>
        <input type="search" value={query} onChange={e => setQuery(e.target.value)}
          aria-label="搜索示例记录" placeholder={onlyStars ? '搜索收藏' : '搜索剪贴板历史'}/>
      </label>
      <div className={styles.list}>
        {results.map(({icon, label, color}) => {
          const star = favorites.includes(label);
          return (
            <div className={styles.entry} key={label}>
              <button type="button" aria-label={'模拟粘贴 ' + label} onClick={() => setPasted(label)}>
                <span style={{color, backgroundColor: color + '15'}}><Icon name={icon}/></span>
                {icon === 'image' ? <img src="/img/cabin.webp" alt={label} width="84" height="44"/> : label}
              </button>
              <button type="button" aria-pressed={star} aria-label={'收藏 ' + label}
                onClick={() => setFavorites(star ? favorites.filter(f => f !== label) : [...favorites, label])}>
                <Icon name="star"/>
              </button>
            </div>
          );
        })}
        {!results.length && <p className={styles.empty}>{query ? '没有匹配的记录' : '点击记录旁的星标即可收藏'}</p>}
      </div>
      <div className={styles.status} aria-live="polite">
        {pasted ? <><Icon name="check"/> 模拟粘贴 · {pasted}</> : <>{results.length} 条记录</>}
      </div>
    </section>
  );
}

const tools: [IconName, string][] = [
  ['square', '矩形'], ['circle', '椭圆'], ['arrow', '箭头'], ['pen', '画笔'], ['text', '文字'], ['undo', '撤销'],
];

export function CaptureDemo() {
  const [marks, setMarks] = useState<IconName[]>([]);
  return (
    <div className={styles.capture} role="group" aria-label="截图标注练习">
      <div className={styles.selection}>
        <img src="/img/cabin.webp" alt="湖边小屋，试着用下方工具为这张截图添加标注" width="360" height="222"/>
        <i/><i/><i/><i/>
        <svg viewBox="0 0 360 222" aria-hidden="true">
          <g fill="none" stroke="#ff4444" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
            {marks.includes('square') && <rect x="147" y="60" width="203" height="89" rx="5"/>}
            {marks.includes('circle') && <ellipse cx="81" cy="98" rx="39" ry="22"/>}
            {marks.includes('arrow') && <path d="M111 191 220 133l-11 21m11-21-23-1"/>}
            {marks.includes('pen') && <path d="M26 171q5 14 20 0t20 0t20 0t20 0"/>}
          </g>
          {marks.includes('text') && <text x="19" y="43" fill="white" fontSize="24" fontWeight="bold">湖边小屋</text>}
        </svg>
      </div>
      <div className={styles.tools}>
        {tools.map(([icon, label]) => <button key={icon} type="button" aria-label={label} title={label}
          disabled={icon === 'undo' && !marks.length} aria-pressed={icon === 'undo' ? undefined : marks.includes(icon)}
          onClick={() => setMarks(icon === 'undo' ? marks.slice(0, -1) : marks.includes(icon) ? marks.filter(m => m !== icon) : [...marks, icon])}>
          <Icon name={icon}/>
        </button>)}
      </div>
    </div>
  );
}
