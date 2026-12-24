import type { Props } from '@theme/Footer/Layout';
import React from 'react';

// 로고는 왼쪽, 링크는 오른쪽, 저작권은 구분선 아래에 두는 푸터 배치
export default function FooterLayout({
  links,
  logo,
  copyright,
}: Props): React.ReactElement {
  return (
    <footer className="theme-layout-footer footer">
      <div className="footer__inner">
        <div className="footer__top">
          {logo && <div>{logo}</div>}
          {links}
        </div>
        {copyright && <div className="footer__legal">{copyright}</div>}
      </div>
    </footer>
  );
}
