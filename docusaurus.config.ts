import {readFileSync} from 'node:fs';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {PluginOptions as LocalSearchOptions} from '@easyops-cn/docusaurus-search-local';
import {siteLinks} from './src/siteLinks';

// Only link to stable Windows assets documented in the synced release history.
const history = readFileSync('docs/changelog.md', 'utf8');
const version = history.match(/github\.com\/ceastld\/eaclip\/releases\/tag\/rust-v(\d+\.\d+\.\d+)\)/)?.[1] ?? '';

const config: Config = {
  title: 'EaClip',
  tagline: 'Windows 剪贴板与截图工具',
  favicon: 'img/favicon.ico',
  customFields: {version},
  headTags: [{tagName: 'link', attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'}}],
  future: {v4: true},
  url: 'https://clip.alinko.cc',
  baseUrl: '/',
  organizationName: 'ceastld',
  projectName: 'betterclip-docs',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },
  i18n: {defaultLocale: 'zh-Hans', locales: ['zh-Hans']},
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'zh'],
        docsRouteBasePath: '/docs',
        indexBlog: false,
        indexPages: false,
        ignoreFiles: [/legacy-changelog/],
      } satisfies LocalSearchOptions,
    ],
  ],
  presets: [
    [
      'classic',
      {
        docs: {sidebarPath: './sidebars.ts', routeBasePath: 'docs'},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: 'img/apple-touch-icon.png',
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'EaClip',
      logo: {alt: '', src: 'img/eaclip.svg'},
      items: [
        {
          type: 'dropdown',
          label: '功能介绍',
          position: 'left',
          items: [
            {label: '剪贴板历史', to: '/#history'},
            {label: '截图与标注', to: '/#capture'},
            {label: '屏幕贴图', to: '/#pin'},
            {label: '文字识别', to: '/#ocr'},
            {label: '录屏与 GIF', to: '/#record'},
            {label: '跨设备同步', to: '/#sync'},
          ],
        },
        {type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: '使用手册'},
        {to: '/docs/changelog', label: '更新日志', position: 'left'},
        {to: '/community', label: '讨论与反馈', position: 'left'},
        {type: 'search', position: 'right'},
        {to: '/download', label: '下载', position: 'right', className: 'nav-download'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {label: '下载', to: '/download'},
        {label: '使用手册', to: '/docs/'},
        {label: '快捷键', to: '/docs/hotkeys'},
        {label: '常见问题', to: '/docs/faq'},
        {label: '讨论与反馈', to: '/community'},
        {label: 'GitHub', href: siteLinks.repository},
      ],
      copyright: `© ${new Date().getFullYear()} EaClip`,
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.vsDark},
  } satisfies Preset.ThemeConfig,
};

export default config;
