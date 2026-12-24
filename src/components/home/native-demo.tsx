import Link from '@docusaurus/Link';
import { ArrowRightIcon } from '@site/src/components/svg/icons';
import React, { useState } from 'react';

import CodePanel from './code-block';

type Demo = {
  label: string;
  method: string;
  code: string;
  /** 네이티브 기능을 부르는 줄 */
  highlight: string;
  description: string;
  to: string;
  image: string;
  imageAlt: string;
  /** 휴대폰의 아래쪽 절반만 그린 이미지는 위에 붙인다. */
  anchor?: 'top';
};

const DEMOS: Demo[] = [
  {
    label: '푸시 알림',
    method: 'Nachocode.push',
    code: `// 앱에서 바로 로컬 푸시를 보냅니다.
Nachocode.push.sendLocalPush(
  {
    title: '깜짝 쿠폰 발송!',
    content: '지금 바로 앱에서 확인해보세요!',
    link: 'https://nachocode.io/pricing',
  },
  result => {
    console.log(result.status); // 'success'
  }
);`,
    highlight: '{2}',
    description:
      '로컬 푸시는 SDK로, 사용자 데이터에 맞춘 개인화 푸시는 서버 API로 보냅니다.',
    to: '/docs/sdk/namespaces/push',
    image: '/img/home/demo-push.webp',
    imageAlt: '잠금 화면에 푸시 알림이 도착한 휴대폰',
  },
  {
    label: '인앱결제',
    method: 'Nachocode.iap',
    code: `// 스토어에 등록한 상품의 결제를 시작합니다.
Nachocode.iap.purchase(productKey, userId, result => {
  if (result.status.success) {
    alert('구매가 성공했습니다.');
  } else {
    alert('결제에 실패했습니다.');
  }
});`,
    highlight: '{2}',
    description:
      '플레이스토어와 앱 스토어에 등록한 디지털 상품을 앱 안에서 판매합니다.',
    to: '/docs/sdk/namespaces/iap',
    image: '/img/home/demo-iap.webp',
    imageAlt: '스토어 결제 창이 열린 휴대폰',
    anchor: 'top',
  },
  {
    label: 'QR 스캐너',
    method: 'Nachocode.scanner',
    code: `// 네이티브 카메라로 QR 코드를 읽습니다.
Nachocode.scanner.openQRCodeScanner(
  { openDirect: false },
  (data, error) => {
    if (error) {
      console.error('QR 코드 스캔 실패: ', error.message);
    } else {
      console.log('QR 코드 데이터:', data);
    }
  }
);`,
    highlight: '{2}',
    description:
      '카메라로 읽은 값을 웹에서 바로 받거나, 읽은 주소로 곧장 이동시킵니다.',
    to: '/docs/sdk/namespaces/scanner',
    image: '/img/home/demo-qr.webp',
    imageAlt: 'QR 코드를 스캔하는 휴대폰',
  },
  {
    label: '생체 인증',
    method: 'Nachocode.authentication',
    code: `// 지문이나 얼굴로 본인을 확인합니다.
Nachocode.authentication.useBiometrics(result => {
  if (result.authenticated) {
    console.log('인증됨');
  } else {
    console.log(result.error?.message);
  }
});`,
    highlight: '{2}',
    description: '지문·얼굴 인증으로 간편하고 안전한 로그인을 제공합니다.',
    to: '/docs/sdk/namespaces/authentication',
    image: '/img/home/demo-biometrics.webp',
    imageAlt: '얼굴 인증을 요청하는 휴대폰',
  },
  {
    label: '공유하기',
    method: 'Nachocode.share',
    code: `// OS 기본 공유 창을 엽니다.
Nachocode.share.openSharing({
  title: '나쵸코드 최신 업데이트',
  url: 'https://developer.nachocode.io',
  text: '최신 SDK 업데이트 소식을 확인해보세요!',
});`,
    highlight: '{2}',
    description: '제목, 링크, 텍스트를 OS 기본 공유 창으로 내보냅니다.',
    to: '/docs/sdk/namespaces/share',
    image: '/img/home/demo-share.webp',
    imageAlt: '네이티브 공유 창이 열린 휴대폰',
    anchor: 'top',
  },
];

/** SDK 코드와 그 결과로 휴대폰에서 일어나는 일을 나란히 보여 주는 데모 */
export function NativeDemo() {
  const [index, setIndex] = useState(0);
  const demo = DEMOS[index];

  return (
    <div className="flex w-full max-w-[1200px] flex-col items-center gap-6">
      <div className="flex max-w-full gap-1 overflow-x-auto rounded-round border border-solid border-neutral-gray-150 bg-neutral-gray-white p-1.5 shadow-tertiary">
        {DEMOS.map((item, i) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`shrink-0 whitespace-nowrap rounded-round border-0 px-4 py-2 text-[15px] font-bold leading-[24px] transition-colors md:px-5 ${
              i === index
                ? 'bg-neutral-gray-900 text-neutral-gray-white'
                : 'bg-transparent text-neutral-text-3 hover:bg-neutral-gray-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid w-full gap-3 lg:h-[500px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[32px] bg-[#1d1b19]">
          <CodePanel
            key={demo.method}
            snippets={{ [demo.method]: demo.code }}
            highlight={demo.highlight}
          />
          <div className="flex flex-col gap-3 p-6 lg:pb-8">
            <p className="m-0 break-keep text-[16px] font-medium leading-[1.6] text-neutral-gray-200">
              {demo.description}
            </p>
            <Link
              to={demo.to}
              className="inline-flex items-center gap-1.5 self-start text-[15px] font-bold text-brand-primary-400 hover:text-brand-primary-300"
            >
              {demo.label} 문서 보기
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
        <div className="home-stage relative h-[380px] overflow-hidden rounded-[32px] lg:h-auto">
          <img
            key={demo.image}
            src={demo.image}
            alt={demo.imageAlt}
            width={760}
            height={968}
            className={`home-stage__phone absolute left-1/2 h-[92%] w-auto max-w-none ${
              demo.anchor === 'top'
                ? 'top-0 [--home-phone-from:-36px]'
                : 'bottom-0'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
