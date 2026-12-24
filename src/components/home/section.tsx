import Heading from '@theme/Heading';
import React from 'react';

type SectionProps = {
  title: string;
  description?: string;
  /** 회색 둥근 패널 안에 넣을지 여부 */
  panel?: boolean;
  children: React.ReactNode;
};

/** 랜딩 페이지 섹션의 공통 여백·제목 */
export function Section({
  title,
  description,
  panel = false,
  children,
}: SectionProps) {
  return (
    <section className={panel ? 'px-3 md:px-6' : ''}>
      <div
        className={`mx-auto w-full max-w-[1856px] px-5 py-[72px] md:px-10 md:py-[112px] ${
          panel ? 'rounded-[36px] bg-neutral-gray-100 lg:rounded-[64px]' : ''
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 md:gap-14">
          <div className="flex flex-col gap-4 text-center">
            <Heading
              as="h2"
              className="m-0 break-keep text-[28px] font-bold leading-[1.4] tracking-[-1px] text-neutral-text-1 md:text-[38px]"
            >
              {title}
            </Heading>
            {description && (
              <p className="m-0 break-keep text-[16px] font-medium leading-[1.6] text-neutral-text-3 md:text-[19px]">
                {description}
              </p>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
