import type * as Preset from '@docusaurus/preset-classic';
import type { Config } from '@docusaurus/types';

import llmsTxtPlugin from './src/plugins/llms-txt';
import { nachocodePrismTheme } from './src/utils/prism-theme';

const config: Config = {
  title: 'nachocode Developer',
  tagline: '가장 빠르고 쉬운 노코드 & 로우코드 앱 빌더, nachocode',
  url: 'https://developer.nachocode.io',
  favicon: 'favicon.ico',
  baseUrl: '/',
  trailingSlash: false,
  staticDirectories: ['static'],

  // GitHub pages deployment config.
  organizationName: 'FlipperCorporation',
  projectName: 'nachocode-developer-hub',

  onBrokenAnchors: 'throw',
  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'warn' } },

  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'mask-icon',
        href: '/favicon.svg',
        color: '#000000',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-Black.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-Bold.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-ExtraBold.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-ExtraLight.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-Light.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-Medium.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-Regular.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-SemiBold.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        href: '/fonts/pretendard/Pretendard-Thin.subset.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
      },
    },
  ],

  i18n: { defaultLocale: 'ko', locales: ['ko'] },

  presets: [
    [
      'classic',
      {
        docs: { sidebarPath: './sidebars.ts' },
        blog: false,
        theme: { customCss: ['./src/css/custom.css', './src/css/theme.css'] },
        gtag:
          process.env.NODE_ENV === 'production'
            ? {
                trackingID: 'G-E023WXQCL8', // Google Analytics 4 측정 ID
              }
            : undefined,
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
      {
        name: 'keywords',
        content:
          '개발자, 앱 빌더, 앱 빌드, 로우코드, 웹뷰 앱, 웹 앱, 네이티브 앱, 하이브리드 앱, 안드로이드, Android, iOS, WebView, WKWebView, 나쵸코드, JavaScript, nachocode',
      },
    ],
    colorMode: {
      disableSwitch: true, // 다크모드 토글 버튼 비활성화
      defaultMode: 'light', // 기본 모드를 라이트로 설정
    },
    image: 'img/og-image.png',
    docs: { sidebar: { hideable: true, autoCollapseCategories: true } },
    announcementBar: {
      id: 'sdk_release_v2_0_0',
      content: `nachocode Client SDK v2.0.0이 배포되었습니다. <a href="/docs/releases/v2/release-v-2-0">릴리즈 노트 보기</a>`,
      isCloseable: true,
    },
    navbar: {
      title: 'Developer',
      logo: {
        alt: 'nachocode',
        src: 'img/brand/nachocode-logo.svg',
        width: 149,
        height: 28,
      },
      items: [
        {
          to: 'docs/guide/intro', // Guide의 시작 페이지로 이동
          activeBasePath: 'docs/guide',
          label: '가이드',
          position: 'left',
        },
        {
          to: 'docs/api/intro', // API의 시작 페이지로 이동
          activeBasePath: 'docs/api',
          label: 'API',
          position: 'left',
        },
        {
          to: 'docs/sdk/intro', // SDK의 시작 페이지로 이동
          activeBasePath: 'docs/sdk',
          label: 'SDK',
          position: 'left',
        },
        {
          to: 'docs/mcp/intro', // MCP 문서 시작 페이지로 이동
          activeBasePath: 'docs/mcp',
          label: 'MCP',
          position: 'left',
        },
        {
          to: 'docs/releases/v2/intro', // Version 2 릴리즈노트 목차로 이동
          activeBasePath: 'docs/releases',
          label: '릴리즈노트',
          position: 'left',
        },
        {
          label: 'GitHub',
          href: 'https://github.com/FlipperCorporation',
          position: 'right',
        },
      ],
    },
    footer: {
      logo: {
        alt: 'nachocode',
        src: 'img/brand/nachocode-logo.svg',
        href: '/',
        width: 149,
        height: 28,
      },
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'User Guide', href: 'https://docs.nachocode.io' },
            { label: 'Developer Guide', to: '/docs/guide/intro' },
            { label: 'API', to: '/docs/api/intro' },
            { label: 'SDK', to: '/docs/sdk/intro' },
            { label: 'MCP', to: '/docs/mcp/intro' },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/company/nachocode',
            },
            {
              label: 'Instagram',
              href: 'https://www.instagram.com/nachocode.io',
            },
            {
              label: 'Facebook',
              href: 'https://www.facebook.com/people/Nachocodeofficial/61554676677985',
            },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@nachocode-official',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'nachocode.io',
              href: 'https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide',
            },
            { label: 'GitHub', href: 'https://github.com/FlipperCorporation' },
            { label: 'Discord', href: 'https://discord.gg/6uuw4vRMdk' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Flipper Corporation, Inc. All Rights Reserved.`,
    },
    prism: { theme: nachocodePrismTheme },
  } satisfies Preset.ThemeConfig,

  scripts: [
    {
      src: '/js/copy-heading-link.js',
      async: true,
    },
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en', 'ko'],
        docsRouteBasePath: '/docs',
        indexBlog: false,
        indexPages: false,
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutHint: false,
        searchBarShortcutKeymap: 'ctrl+shift+f',
        searchResultLimits: 8,
        searchResultContextMaxLength: 60,
        // 릴리즈 노트 개별 페이지는 검색 결과를 가리므로 인덱스에서 제외한다 (intro 목록 페이지는 유지).
        ignoreFiles: [/^docs\/releases\/.*\/release-v-/],
      },
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-pwa',
      {
        debug: false,
        offlineModeActivationStrategies: [
          'appInstalled',
          'standalone',
          'queryString',
        ],
        pwaHead: [
          {
            tagName: 'link',
            rel: 'icon',
            href: '/android-chrome-192x192.png',
          },
          {
            tagName: 'link',
            rel: 'manifest',
            href: '/site.webmanifest',
          },
          {
            tagName: 'meta',
            name: 'theme-color',
            content: '#000000',
          },
          {
            tagName: 'meta',
            name: 'apple-mobile-web-app-capable',
            content: 'yes',
          },
          {
            tagName: 'meta',
            name: 'apple-mobile-web-app-status-bar-style',
            content: 'default',
          },
        ],
      },
    ],
    llmsTxtPlugin,
  ],
};

export default config;
