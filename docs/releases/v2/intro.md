---
sidebar_label: 'V2'
pagination_label: 'Version 2 릴리즈노트 목차'
description: nachocode Client SDK와 앱소스(Android, iOS) Version 2의 릴리즈 노트를 마이너 버전별로 확인할 수 있습니다.
keywords:
  [
    릴리즈노트,
    SDK 릴리즈노트,
    앱소스 릴리즈노트,
    nachocode Client SDK,
    Android 앱소스,
    iOS 앱소스,
    Version 2,
    Release Notes,
    Changelog,
  ]
image: /img/docs/releases/release_note_app_source.png
---

# nachocode Version 2 릴리즈 노트

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_app_source.png'/>

> 🔔 **최신화 일자:** 2026-12-24

nachocode Client SDK와 앱소스(Android, iOS) **Version 2**의 업데이트 내용을 정리한 릴리즈 노트입니다.

:::tip App Source란?
[앱소스 (App Source)](/docs/guide/app-source) 가이드에서 나쵸코드 앱소스의 상세 설명을 확인하세요.
:::

---

## 🔢 버전 규칙 {#versioning}

Version 2부터 SDK, iOS 앱소스, Android 앱소스는 아래 규칙으로 버전을 올립니다.

- **메이저·마이너 버전은 함께 올립니다.** 예를 들어 SDK **2.1.x**는 앱소스 **2.1.x**와 짝을 이룹니다.
- **패치 버전은 플랫폼별로 따로 올립니다.** 버그 수정은 필요한 플랫폼에만 배포됩니다.
- **릴리즈 노트는 마이너 버전 단위로 하나씩** 작성하며, 한 페이지 안에 SDK·iOS·Android의 패치 버전을 모두 담습니다.

---

## 🚀 최신 SDK 릴리즈 {#latest-sdk}

- [ver.2.0.0 릴리즈 노트](./release-v-2-0#sdk-2-0-0)

- **현재 배포된 최신 버전 가져오기 (`@2.0.0`)**

  ```html
  <script src="https://cdn.nachocode.io/nachocode/client-sdk/@2.0.0/client-sdk.min.js"></script>
  ```

---

## 📖 전체 릴리즈 노트 목록 {#release-list}

| 버전                       | 릴리즈 날짜 | SDK   | iOS   | Android | 주요 내용                                                                 |
| -------------------------- | ----------- | ----- | ----- | ------- | ------------------------------------------------------------------------- |
| [ver.2.1](./release-v-2-1) | 2026-12-23  | -     | 2.1.0 | 2.1.0   | Apple 로그인(Firebase), 비밀번호 자동완성, 통신사 위젯 KT 지원            |
| [ver.2.0](./release-v-2-0) | 2026-11-30  | 2.0.0 | 2.0.1 | 2.0.6   | Android Kotlin 전환, SDK 통신·요청·에러 처리 방식 개편, 탭바 커스터마이징 |

:::info Version 1 릴리즈 노트
Version 1의 릴리즈 노트는 [SDK](/docs/releases/v1/sdk/intro), [Android 앱소스](/docs/releases/v1/app-source/android/intro), [iOS 앱소스](/docs/releases/v1/app-source/ios/intro)에서 확인할 수 있습니다.
:::
