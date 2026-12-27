import type {CSSProperties} from 'react';

const paths = {
  windows: <path fill="currentColor" stroke="none" d="M1 3.8 10.3 2.5v8.6H1zm10.8-1.5L23 .7v10.4H11.8zM1 12.6h9.3v8.8L1 20zm10.8 0H23v10.7l-11.2-1.7z"/>,
  book: <path d="M12 6c-3-2-6-2.5-10-2v15c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v14"/>,
  right: <path d="M4 12h16m-6-6 6 6-6 6"/>,
  chevron: <path d="m9 6 6 6-6 6"/>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>,
  copy: <><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/></>,
  search: <><circle cx="10.5" cy="10.5" r="7.4"/><path d="m16 16 5 5"/></>,
  clipboard: <><rect x="8" y="2" width="8" height="5" rx="1.7"/><path d="M7 4.5H5.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-13a2 2 0 0 0-2-2H17M8 12h8m-8 4h5"/></>,
  star: <path d="m12 2 3.1 6.3 7 1-5.1 5 1.25 7L12 18l-6.25 3.3 1.25-7-5.1-5 7-1z"/>,
  pin: <path d="m9 4 11 11m-3-3-5.3 5.3-1.2 4.2-8-8 4.2-1.2L12 7m-5.5 10.5-4 4M10 5l3-3 9 9-3 3"/>,
  text: <path d="M4 7V4h16v3M12 4v16m-4 0h8"/>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="m3 18 5-5 4 4 4-6 5 5"/></>,
  link: <path d="m9.5 14.5 5-5m-8 1L4 13a5 5 0 0 0 7 7l3-3m-4-10 3-3a5 5 0 0 1 7 7l-3 3"/>,
  folder: <path d="M2 7V5.5A1.5 1.5 0 0 1 3.5 4H9l3 3h8.5A1.5 1.5 0 0 1 22 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5ZM2 10h20"/>,
  check: <path d="m4 12 5 5L20 6"/>,
  crop: <path d="M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4m0 8v4a1 1 0 0 1-1 1h-4m-8 0H4a1 1 0 0 1-1-1v-4m4-4h10m-5-5v10"/>,
  ocr: <path d="M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4m0 8v4a1 1 0 0 1-1 1h-4m-8 0H4a1 1 0 0 1-1-1v-4m5-8h8m-4 0v8m-2 0h4"/>,
  record: <><rect x="2" y="4.5" width="20" height="15" rx="3"/><circle cx="12" cy="12" r="3.7" fill="currentColor" stroke="none"/></>,
  sync: <path d="M2 10h4v10H2zM10 16h10a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v1m6 14h8m-5 0v-4m-4-6h7l-2-2m2 2-2 2"/>,
  square: <rect x="3" y="4.5" width="18" height="15" rx="1.5"/>,
  circle: <circle cx="12" cy="12" r="9"/>,
  arrow: <path d="M4 20 20 4M10 5l10-1-1 10"/>,
  pen: <path d="m3 21 5-1L21 7l-4-4L4 16Zm11-15 4 4M4 16l4 4"/>,
  undo: <path d="M4 9h10a6 6 0 0 1 0 12H9M9 4 4 9l5 5"/>,
  play: <path d="M6 4v16l14-8z" fill="currentColor"/>,
  pause: <path d="M8 5v14m8-14v14" strokeWidth="4"/>,
  reset: <path d="M4 11a8 8 0 1 1 1 5M4 5v6h6"/>,
};
export type IconName = keyof typeof paths;
export default function Icon({name, size = 20, style}: {name: IconName; size?: number; style?: CSSProperties}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>{paths[name]}</svg>;
}
