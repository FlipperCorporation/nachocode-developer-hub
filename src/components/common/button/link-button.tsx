import Link from '@docusaurus/Link';
import React from 'react';

import { ArrowRightIcon } from '@site/src/components/svg/icons';

const VARIANT_CLASSES = {
  default:
    'bg-neutral-gray-900 text-neutral-gray-white hover:bg-[#42403C] hover:text-neutral-gray-white',
  outline:
    'border border-solid border-neutral-gray-900 bg-neutral-gray-white text-neutral-text-1 hover:bg-neutral-gray-100 hover:text-neutral-text-1',
} as const;

type LinkButtonProps = {
  to: string;
  variant?: keyof typeof VARIANT_CLASSES;
  children: React.ReactNode;
};

/** 랜딩 페이지의 알약 모양 링크 버튼 */
export function LinkButton({
  to,
  variant = 'default',
  children,
}: LinkButtonProps) {
  return (
    <Link
      to={to}
      className={`group inline-flex h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-round px-5 text-[16px] font-bold no-underline transition-colors duration-200 hover:no-underline md:px-7 ${VARIANT_CLASSES[variant]}`}
    >
      {children}
      <ArrowRightIcon
        size={20}
        className="transition-transform duration-200 group-hover:translate-x-0.5"
      />
    </Link>
  );
}
