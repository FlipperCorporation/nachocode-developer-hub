import React, { ImgHTMLAttributes } from 'react';

type ThumbnailImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
};

// 썸네일은 단색 배경 가운데에 아이콘이 있는 그림이라, 남는 좌우를 같은 색으로 채운다.
const DEFAULT_BACKGROUND = '#f8f8f8';
const BACKGROUNDS: [pathPart: string, color: string][] = [
  ['/GUIDE/intro', '#f96d32'],
  ['/release_note_android', '#f6ffed'],
  ['/release_note_ios', '#e6f4ff'],
  ['/release_note_app_source', '#fffbe7'],
];

function getBackground(src: string) {
  return (
    BACKGROUNDS.find(([pathPart]) => src.includes(pathPart))?.[1] ??
    DEFAULT_BACKGROUND
  );
}

export function ThumbnailImage({
  src,
  alt = 'Thumbnail Image',
  width = 1400,
  height = 732,
  className = '',
  style,
  ...props
}: ThumbnailImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`mb-6 h-[148px] w-full rounded-2xl object-contain md:h-[200px] ${className}`}
      style={{ backgroundColor: getBackground(src), ...style }}
      {...props}
    />
  );
}
