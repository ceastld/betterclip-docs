import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {PluginOptions as LocalSearchOptions} from '@easyops-cn/docusaurus-search-local';
import {siteLinks} from './src/siteLinks';

const config: Config = {
  title: 'eaclip',
  tagline: 'Windows 剪贴板管理器',
  favicon: 'img/favicon.ico',
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: '/img/apple-touch-icon.png',
      },
    },
  ],

  future: {
    v4: true,
  },

  url: 'https://clip.alinko.cc',
  baseUrl: '/',

  organizationName: 'ceastld',
  projectName: 'betterclip-docs',

  onBrokenLinks: 'throw',

  // docs/*.md are generated from the product repo's docs/user (plain Markdown, not MDX).
  markdown: {
    format: 'detect',
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'zh'],
        docsRouteBasePath: '/docs',
        indexBlog: false,
        indexPages: false,
      } satisfies LocalSearchOptions,
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/apple-touch-icon.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'eaclip',
      logo: {
        alt: 'Cea 剪贴板',
        src: 'img/logo.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: '文档',
        },
        {
          to: '/docs/changelog',
          label: '更新记录',
          position: 'left',
        },
        {
          to: '/community',
          label: '讨论与反馈',
          position: 'left',
        },
        {
          type: 'search',
          position: 'right',
        },
        {
          href: siteLinks.release,
          label: '下载',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {label: '使用文档', to: '/docs/'},
        {label: '安装与配置', to: '/docs/install'},
        {label: '常见问题', to: '/docs/faq'},
        {label: '讨论与反馈', to: '/community'},
        {label: 'GitHub', href: siteLinks.repository},
      ],
      copyright: `© ${new Date().getFullYear()} Cea 剪贴板（eaclip）`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
