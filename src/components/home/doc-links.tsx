import Link from '@docusaurus/Link';
import {
  ArrowRightIcon,
  BookIcon,
  BracesIcon,
  CodeIcon,
  HistoryIcon,
  type IconProps,
  PlugIcon,
} from '@site/src/components/svg/icons';
import React from 'react';

type DocLink = {
  Icon: React.ComponentType<IconProps>;
  title: string;
  description: string;
  to: string;
  wide?: boolean;
};

const DOC_LINKS: DocLink[] = [
  {
    Icon: CodeIcon,
    title: 'SDK',
    description:
      '웹에서 네이티브 기능을 부르는 JavaScript Client SDK의 설치 방법과 네임스페이스별 메서드',
    to: '/docs/sdk/intro',
    wide: true,
  },
  {
    Icon: BracesIcon,
    title: 'API',
    description:
      '서버에서 푸시 알림을 보내고 앱 유저를 관리하는 Open API의 인증 방법과 엔드포인트',
    to: '/docs/api/intro',
    wide: true,
  },
  {
    Icon: BookIcon,
    title: '가이드',
    description: '푸시 알림, 딥링크, 인앱 결제, 웹훅 설정',
    to: '/docs/guide/intro',
  },
  {
    Icon: PlugIcon,
    title: 'MCP',
    description: 'Claude, ChatGPT, Cursor, Codex에 nachocode 연결',
    to: '/docs/mcp/intro',
  },
  {
    Icon: HistoryIcon,
    title: '릴리즈노트',
    description: 'SDK와 Android, iOS 앱소스의 버전별 변경 사항',
    to: '/docs/releases/v2/intro',
  },
];

/** 문서 섹션 다섯 곳으로 가는 카드 */
export function DocLinks() {
  return (
    <div className="grid gap-4 md:grid-cols-6">
      {DOC_LINKS.map(({ Icon, title, description, to, wide }) => (
        <Link
          key={title}
          to={to}
          className={`group flex flex-col gap-3 rounded-[28px] border border-solid border-neutral-gray-200 bg-neutral-gray-white p-7 text-neutral-text-3 no-underline transition-shadow duration-200 hover:text-neutral-text-3 hover:no-underline hover:shadow-[0_12px_40px_rgba(20,19,17,0.08)] lg:p-8 ${
            wide ? 'md:col-span-3' : 'md:col-span-2'
          }`}
        >
          <span className="flex items-center gap-3 text-[20px] font-bold leading-[1.4] tracking-[-0.5px] text-neutral-text-1 lg:text-[22px]">
            <Icon size={24} className="text-brand-primary-600" />
            {title}
            <ArrowRightIcon
              size={22}
              className="ml-auto text-neutral-gray-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand-primary-600"
            />
          </span>
          <span className="text-[16px] font-medium leading-[1.6]">
            {description}
          </span>
        </Link>
      ))}
    </div>
  );
}
