import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import React, { JSX } from 'react';

import { LinkButton } from '@site/src/components/common/button/link-button';
import {
  BackKeyIcon,
  FaceIdIcon,
  LayersIcon,
  QrIcon,
  ShieldIcon,
  VibrateIcon,
} from '@site/src/components/svg/icons';

import CodePanel from '@site/src/components/home/code-block';
import { DocLinks } from '@site/src/components/home/doc-links';
import FeatureCard from '@site/src/components/home/feature-card';
import { NativeDemo } from '@site/src/components/home/native-demo';
import { ResourceExplorer } from '@site/src/components/home/resource-explorer';
import { Section } from '@site/src/components/home/section';

const LOAD_SNIPPET = `<script src="https://cdn.nachocode.io/nachocode/client-sdk/@latest/client-sdk.min.js"></script>`;

const INIT_SNIPPET = `<script>
  // SDK가 로드되었는지 확인한 후 초기화를 시도합니다.
  if (window.Nachocode) {
    Nachocode.init('your_api_key_here', { logger: true });
  } else {
    console.error('Nachocode SDK is not loaded.');
  }
</script>`;

const FEATURES = [
  {
    Icon: VibrateIcon,
    title: '진동 / 햅틱 피드백',
    description:
      '사용자에게 촉각적인 경험을 제공하도록, 햅틱 피드백 및 진동 기능과 설정을 지원합니다.',
    to: '/docs/sdk/namespaces/vibration',
  },
  {
    Icon: FaceIdIcon,
    title: '생체 인증',
    description:
      '지문, 얼굴 인증 등 개인의 고유한 생체 정보로 간편하고 안전한 로그인을 제공할 수 있습니다.',
    to: '/docs/sdk/namespaces/authentication',
  },
  {
    Icon: QrIcon,
    title: 'QR 리더기',
    description:
      '카메라로 QR 코드를 스캔하여 웹사이트 방문, 정보 저장 같은 작업을 실행합니다.',
    to: '/docs/sdk/namespaces/scanner',
  },
  {
    Icon: ShieldIcon,
    title: '권한 요청 시점 제어',
    description:
      '카메라, 위치, 푸시 권한을 사용하는 시점에 요청하거나 제어할 수 있도록 지원합니다.',
    to: '/docs/sdk/namespaces/permission',
  },
  {
    Icon: LayersIcon,
    title: 'Back / Foreground 감지',
    description:
      '앱이 화면에 활성화된 상태인지, 백그라운드에서 실행 중인지 감지할 수 있습니다.',
    to: '/docs/sdk/namespaces/event',
  },
  {
    Icon: BackKeyIcon,
    title: '안드로이드 백 키 제어',
    description:
      '안드로이드 네이티브 백 키가 눌렸을 때 특정 작업을 실행할 수 있는 기능을 제공합니다.',
    to: '/docs/sdk/namespaces/backkey',
  },
];

const Hero = () => (
  <section className="flex flex-col items-center gap-12 px-5 pb-[72px] pt-14 md:gap-16 md:px-10 md:pb-[112px] md:pt-[88px]">
    <div className="flex flex-col items-center gap-5 text-center">
      <p className="m-0 text-[16px] font-bold text-brand-primary-800 md:text-[18px]">
        nachocode Developer
      </p>
      <Heading
        as="h1"
        className="m-0 break-keep text-[clamp(26px,7.4vw,34px)] font-bold leading-[1.35] tracking-[-1px] text-neutral-text-1 md:text-[56px] md:tracking-[-1.5px]"
      >
        코드 몇 줄로 <br />
        웹에 네이티브 기능을 더하세요
      </Heading>
      <p className="m-0 break-keep text-[16px] font-medium leading-[1.6] text-neutral-text-3 md:text-[20px]">
        API & SDK로 쉽고 간편하게, 빠르게 앱을 개발하세요.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-2 md:gap-3">
        <LinkButton to="/docs/api/intro" variant="outline">
          API 문서 보기
        </LinkButton>
        <LinkButton to="/docs/sdk/getting-started">SDK 시작하기</LinkButton>
      </div>
    </div>
    <NativeDemo />
  </section>
);

const QuickStart = () => (
  <Section
    panel
    title="SDK는 두 단계로 시작합니다"
    description="웹페이지에 스크립트를 넣고 초기화하면 네이티브 앱 기능을 쓸 수 있습니다."
  >
    <ol className="m-0 mx-auto grid w-full max-w-[880px] list-none gap-4 p-0">
      <li className="min-w-0">
        <CodePanel
          language="html"
          snippets={{ '1. SDK 불러오기': LOAD_SNIPPET }}
          className="home-code--wrap"
        />
      </li>
      <li className="min-w-0">
        <CodePanel
          language="html"
          snippets={{ '2. SDK 초기화': INIT_SNIPPET }}
        />
      </li>
    </ol>
  </Section>
);

const BottomBanner = () => (
  <section className="px-3 pb-10 md:px-6 md:pb-16">
    <div className="home-cta mx-auto flex max-w-[1856px] flex-col items-center gap-10 overflow-hidden rounded-[36px] px-5 py-[88px] text-center md:py-[128px] lg:rounded-[64px]">
      <Heading
        as="h2"
        className="m-0 break-keep text-[26px] font-bold leading-[1.4] tracking-[-1px] text-neutral-text-1 md:text-[36px]"
      >
        앱, 지금 즉시 <br className="md:hidden" />
        만들어보고 결정하세요
      </Heading>
      <LinkButton to="/docs/sdk/getting-started">nachocode 시작하기</LinkButton>
    </div>
  </section>
);

export default function Home(): JSX.Element {
  return (
    <Layout
      title="가장 쉬운 하이브리드 앱 개발"
      description="nachocode는 웹 개발자가 JavaScript만으로 고도화된 모바일 하이브리드 앱을 개발할 수 있도록 돕는 로우코드 앱 빌드 플랫폼입니다."
    >
      <main className="break-keep">
        <Hero />
        <QuickStart />
        <Section title="필요한 문서로 바로 이동하세요">
          <DocLinks />
        </Section>
        <Section
          panel
          title="앱 정보와 리소스 활용을 유연하게"
          description="앱 내외부의 다양한 정보에 쉽게 접근하고, 필요한 리소스를 유연하게 활용해보세요."
        >
          <ResourceExplorer />
        </Section>
        <Section
          title="이렇게나 많은 네이티브 앱 기능"
          description="웹 개발자도 네이티브 앱 기능을 코드 몇 줄로 쉽게 사용할 수 있어요."
        >
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(feature => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </Section>
        <BottomBanner />
      </main>
    </Layout>
  );
}
