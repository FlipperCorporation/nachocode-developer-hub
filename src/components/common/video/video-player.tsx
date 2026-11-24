import React, { VideoHTMLAttributes } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';

type VideoPlayerProps = VideoHTMLAttributes<HTMLVideoElement> & {
  src: string;
  title: string;
  poster?: string;
  caption?: string;
};

/**
 * 문서 본문에 소개 영상을 넣는 플레이어.
 * 자동 재생 없이 포스터 이미지를 먼저 보여 주고, 누르면 영상을 내려받아 재생한다.
 */
export function VideoPlayer({
  src,
  title,
  poster,
  caption,
  className = '',
  ...props
}: VideoPlayerProps) {
  const videoSrc = useBaseUrl(src);
  const posterSrc = useBaseUrl(poster ?? '');

  return (
    <figure className="mx-0 mb-6">
      <video
        src={videoSrc}
        poster={poster ? posterSrc : undefined}
        title={title}
        aria-label={title}
        width={1920}
        height={1080}
        controls
        playsInline
        preload="none"
        className={`block w-full h-auto aspect-video bg-black border border-[#00000014] rounded-lg ${className}`}
        {...props}
      >
        <a href={videoSrc}>{title} 영상 보기</a>
      </video>
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-[#757575]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
