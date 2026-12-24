import React, { useState } from 'react';

import CodePanel from './code-block';

type Resource = {
  title: string;
  description: string;
  snippets: Record<string, string>;
};

const RESOURCES: Resource[] = [
  {
    title: '내부 / 외부 브라우저',
    description:
      '앱 안에서 다른 페이지로 자연스럽게 이어지도록, URL을 내부 브라우저로 열지 외부 브라우저로 열지 제어합니다.',
    snippets: {
      기본: `// 기본 옵션 : 'external'
Nachocode.browser.openLink('https://nachocode.io');`,
      '외부 브라우저': `// 외부 브라우저로 URL 오픈
Nachocode.browser.openLink('https://nachocode.io', 'external');`,
      '내부 브라우저': `// 내부 브라우저로 URL 오픈
Nachocode.browser.openLink('https://nachocode.io', 'internal');`,
    },
  },
  {
    title: '사용자 디바이스 / 앱 정보',
    description:
      '디바이스 OS와 모델, 배터리와 네트워크 상태부터 앱 실행 환경과 앱 버전까지 받아옵니다.',
    snippets: {
      '디바이스 OS': `// 디바이스의 OS 정보를 불러옵니다.
const deviceOS = Nachocode.device.getDeviceOS();
console.log(deviceOS); // ex. { os: 'Android', version: '34(14)' }`,
      '디바이스 모델': `// 디바이스의 모델명을 불러옵니다.
const deviceModel = Nachocode.device.getDeviceModel();
console.log(deviceModel); // ex. SM-S928N`,
      '실행 환경': `const runningEnv = Nachocode.env.getRunningEnv(); // 'web' | 'app'`,
      '앱 정보': `const appName = Nachocode.app.getAppName(); // 앱 이름

const appVersion = Nachocode.app.getCurrentAppVersion(); // 앱 버전`,
    },
  },
  {
    title: '앱 내부 저장소',
    description:
      '앱 내부 저장소에 키로 데이터를 저장하고, 저장한 데이터를 다시 불러옵니다.',
    snippets: {
      '데이터 저장하기': `// ex. 'sample'을 키로 앱 내부 저장소에 데이터를 저장합니다.
Nachocode.preference.setData('sample', 'sample data');`,
      '데이터 불러오기': `// ex. 'sample'을 키로 앱 내부 저장소의 데이터를 조회합니다.
Nachocode.preference.getData('sample', data => {
  if (data) {
    alert('Received Data : ' + data);
  } else {
    alert('No received data!');
  }
});`,
    },
  },
];

/** 왼쪽에서 주제를 고르면 오른쪽 코드가 바뀌는 예제 모음 */
export function ResourceExplorer() {
  const [index, setIndex] = useState(0);

  return (
    <div className="grid gap-4 rounded-[32px] bg-neutral-gray-white p-3 md:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <div className="flex flex-col gap-1">
        {RESOURCES.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={`flex flex-col gap-3 rounded-[24px] border-0 p-5 text-left transition-colors md:p-6 ${
              i === index
                ? 'bg-neutral-gray-100 text-neutral-text-1'
                : 'bg-transparent text-neutral-gray-700 hover:text-neutral-text-1'
            }`}
          >
            <span className="text-[18px] font-bold leading-[1.4] tracking-[-0.5px] md:text-[21px]">
              {item.title}
            </span>
            {i === index && (
              <span className="break-keep text-[16px] font-medium leading-[1.6] text-neutral-text-3">
                {item.description}
              </span>
            )}
          </button>
        ))}
      </div>
      <CodePanel
        key={RESOURCES[index].title}
        snippets={RESOURCES[index].snippets}
        className="min-h-[260px] lg:min-h-[300px]"
      />
    </div>
  );
}
