import React, { useEffect, useRef, useState } from 'react';

type YouTubePlayerProps = {
  /** 유튜브 영상 ID. `watch?v=` 또는 `/shorts/` 뒤의 값 */
  id: string;
  title: string;
  caption?: string;
  /** 세로(9:16) 쇼츠 영상이면 true */
  vertical?: boolean;
  className?: string;
};

/** maxresdefault·oardefault 가 없는 영상에 유튜브가 돌려주는 회색 대체 이미지의 너비 */
const PLACEHOLDER_WIDTH = 120;

/**
 * 문서 본문에 nachocode 유튜브 채널 영상을 넣는 플레이어.
 * 처음에는 썸네일만 보여 주고, 누르면 youtube-nocookie 플레이어를 불러와 재생한다.
 * 페이지를 열 때는 유튜브 플레이어 스크립트와 쿠키를 받지 않는다.
 */
export function YouTubePlayer({
  id,
  title,
  caption,
  vertical = false,
  className = '',
}: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [thumbnail, setThumbnail] = useState(
    `https://i.ytimg.com/vi/${id}/${vertical ? 'oardefault' : 'maxresdefault'}.jpg`
  );
  const imgRef = useRef<HTMLImageElement>(null);
  const fallback = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

  const checkThumbnail = (img: HTMLImageElement) => {
    if (img.naturalWidth <= PLACEHOLDER_WIDTH) setThumbnail(fallback);
  };

  // 하이드레이션 전에 이미지가 이미 로드된 경우 onLoad 가 불리지 않으므로 한 번 확인한다.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) checkThumbnail(img);
  }, []);

  const frameClass = vertical
    ? 'aspect-[9/16] max-w-[320px] mx-auto'
    : 'aspect-video';

  return (
    <figure className="mx-0 mb-6">
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-solid border-neutral-gray-200 bg-neutral-gray-100 ${frameClass} ${className}`}
      >
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${title} 재생`}
            className="group absolute inset-0 w-full h-full p-0 border-0 bg-transparent cursor-pointer"
          >
            <img
              ref={imgRef}
              src={thumbnail}
              alt=""
              loading="lazy"
              decoding="async"
              onLoad={e => checkThumbnail(e.currentTarget)}
              onError={() => setThumbnail(fallback)}
              className="block w-full h-full object-cover"
            />
            <svg
              viewBox="0 0 68 48"
              width="68"
              height="48"
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <path
                d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                className="fill-[#212121] opacity-80 transition-all group-hover:fill-[#FF0000] group-hover:opacity-100"
              />
              <path d="M45 24 27 14v20" fill="#fff" />
            </svg>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-center text-sm text-neutral-gray-700">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
