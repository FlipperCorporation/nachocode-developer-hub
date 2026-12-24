import { FileIcon, FolderIcon } from '@site/src/components/svg/icons';
import type { Props } from '@theme/DocCard/Heading/Icon';
import React from 'react';

// 카테고리 목록 카드의 기본 이모지(🗃·📄️)를 브랜드 아이콘으로 바꾼다.
export default function DocCardHeadingIcon({
  item,
}: Props): React.ReactElement {
  const Icon = item.type === 'category' ? FolderIcon : FileIcon;
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-square bg-brand-primary-100 text-brand-primary-700">
      <Icon size={18} />
    </span>
  );
}
