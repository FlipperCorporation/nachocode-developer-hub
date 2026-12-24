import React from 'react';

import { CalendarIcon } from '@site/src/components/svg/icons';

/** 문서 상단의 `> 🔔 **최신화 일자:** 2026-12-17`, 릴리즈 노트의 `> 🔔 **배포 일자:** ..` 표기 */
const DATE_LINE = /^🔔\s*((?:최신화|배포) 일자)\s*:\s*(\d{4}-\d{2}-\d{2})$/u;

function textOf(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (React.isValidElement<{ children?: React.ReactNode }>(node))
    return textOf(node.props.children);
  return '';
}

/**
 * MDX 인용문. 날짜 한 줄짜리 인용문은 작은 메타 정보로 보여 주고, 나머지는 그대로 둔다.
 * Markdown 원문 표기는 MCP 인덱스와 llms.txt가 읽으므로 바꾸지 않고 화면 표시만 바꾼다.
 */
export function DocBlockquote(
  props: React.BlockquoteHTMLAttributes<HTMLQuoteElement>
) {
  const match = textOf(props.children).trim().match(DATE_LINE);
  if (!match) return <blockquote {...props} />;

  const [, label, date] = match;
  return (
    <p className="doc-date">
      <CalendarIcon size={15} />
      {label} <time dateTime={date}>{date}</time>
    </p>
  );
}
