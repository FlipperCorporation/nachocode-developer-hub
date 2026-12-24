import type { PrismTheme } from 'prism-react-renderer';

/** 문서와 랜딩 페이지의 코드 블록에 쓰는 하이라이트 테마. 색은 브랜드 토큰의 밝은 단계에서 골랐다. */
export const nachocodePrismTheme: PrismTheme = {
  plain: { color: '#e8e8e7', backgroundColor: '#1d1b19' },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: { color: '#a3a1a0' },
    },
    { types: ['punctuation', 'operator'], style: { color: '#bbbab9' } },
    {
      types: ['keyword', 'tag', 'selector', 'atrule', 'important'],
      style: { color: '#fba37e' },
    },
    {
      types: ['string', 'char', 'attr-value', 'inserted', 'url'],
      style: { color: '#9ce3b4' },
    },
    { types: ['function', 'method'], style: { color: '#9dcdf9' } },
    {
      types: ['number', 'boolean', 'constant', 'symbol', 'deleted'],
      style: { color: '#ffce9d' },
    },
    {
      types: ['class-name', 'builtin', 'attr-name', 'maybe-class-name'],
      style: { color: '#d7c2ff' },
    },
    { types: ['property'], style: { color: '#fedcce' } },
  ],
};
