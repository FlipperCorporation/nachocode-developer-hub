---
sidebar_position: 2
sidebar_label: SDK로 조회하기
pagination_label: 안전 영역 SDK로 조회하기
description: nachocode SDK의 Nachocode.device.getSafeAreaInsets() 메서드로 기기의 안전 영역 값을 조회하는 방법과, 앱이 주입하는 --safe-area-* CSS 변수와의 차이를 안내합니다. SDK 값은 시스템 바 설정과 관계없이 기기 전체 값이므로 레이아웃 여백에 그대로 더하면 여백이 두 번 생길 수 있습니다.
keywords:
  [
    Safe Area,
    안전 영역,
    getSafeAreaInsets,
    Nachocode.device.getSafeAreaInsets,
    SafeAreaInsets,
    nachocode SDK,
  ]
image: /img/docs/thumbnails/GUIDE/safe-area.png
---

# 안전 영역 SDK로 조회하기

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/GUIDE/safe-area.png'/>

> 🔔 **최신화 일자:** 2026-12-11

## SDK 메서드를 통한 조회 {#sdk-method}

nachocode SDK의 [`Nachocode.device.getSafeAreaInsets()`](/docs/sdk/namespaces/device#get-safe-area-insets) 메서드를 호출하여 **JavaScript로 기기의 Safe Area Insets 값을 조회**할 수 있습니다.

- _since :_ <BadgeWithVersion type="SDK" version="v1.8.0" link="/docs/releases/v1/sdk/release-v-1-8-0" />
- _lastupdated :_ <BadgeWithVersion type="SDK" version="v1.10.5" link="/docs/releases/v1/sdk/release-v-1-10-5" />

### 지원 플랫폼 {#sdk-supported-platform}

| 플랫폼                                                             | 지원 여부        |
| ------------------------------------------------------------------ | ---------------- |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅ 정상 동작     |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅ 정상 동작     |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌ 지원하지 않음 |

### 사용 방법 {#sdk-how-to-use}

```javascript
// 네이티브 앱 환경에서만 호출합니다.
if (Nachocode.env.isApp()) {
  const safeAreaInsets = await Nachocode.device.getSafeAreaInsets();

  if (!safeAreaInsets.isError) {
    console.log(`Top: ${safeAreaInsets.top}px`);
    console.log(`Bottom: ${safeAreaInsets.bottom}px`);
    console.log(`Left: ${safeAreaInsets.left}px`);
    console.log(`Right: ${safeAreaInsets.right}px`);
  } else {
    console.error(`Safe Area Insets 조회 실패: ${safeAreaInsets.errorMessage}`);
  }
}
```

:::tip SDK 메서드 상세 정보
`getSafeAreaInsets()` 메서드에 대한 자세한 API 문서는 다음 링크에서 확인하세요.  
➡️ [**SDK 문서 - getSafeAreaInsets()**](/docs/sdk/namespaces/device#get-safe-area-insets)
:::

---

## CSS 변수와의 차이 {#sdk-vs-css}

`getSafeAreaInsets()`는 **시스템 바 배경 설정과 관계없이 기기의 안전 영역 전체 값**을 돌려줍니다.  
반면 [CSS 변수](./safe-area-css-variables.md#css-values)에는 **웹 화면이 시스템 영역과 실제로 겹치는 만큼**만 들어갑니다.

| 구분                             | 하단 배경 "사용" (웹 화면이 내비게이션 바 위에서 끝남) | 하단 배경 "미사용" (웹 화면이 내비게이션 바 뒤까지) |
| -------------------------------- | ------------------------------------------------------ | --------------------------------------------------- |
| `--safe-area-bottom`             | `0px`                                                  | `48px`                                              |
| `getSafeAreaInsets()`의 `bottom` | `48`                                                   | `48`                                                |

예를 들어 하단 배경을 "사용"하는 앱에서 SDK의 `bottom` 값을 레이아웃 여백에 그대로 더하면, 이미 비켜 있는 내비게이션 바 위에 **빈 공간이 한 번 더** 생깁니다.

![SDK 값을 그대로 더하면 여백이 두 번 생기는 경우](/img/docs/safe-area/safe-area-double-padding.svg)

:::warning 레이아웃 여백에는 CSS 변수를 사용하세요
SDK 값은 기기의 안전 영역 크기 자체가 필요할 때(ex. 기기 정보 수집, 화면 크기 계산) 사용하고, 레이아웃 여백에는 [CSS 변수](./safe-area-css-variables.md)를 사용하세요.  
JavaScript에서 숫자 값이 필요하다면 SDK 대신 CSS 변수를 읽는 방법을 권장합니다. ➡️ [실전 예제 - React에서 Safe Area 적용](./safe-area-examples.md#example-react)
:::

:::caution `--safe-area-*` 변수를 덮어쓰지 마세요
SDK로 조회한 값을 CSS 변수로 쓰고 싶다면 `--device-safe-area-bottom`처럼 **다른 이름**을 사용하세요.  
`--safe-area-*` 이름으로 설정하면 앱이 주입한 값을 덮어써 "빈 공간이 두 번 생기는" 문제가 생기고, 앱이 값을 다시 주입할 때 덮어쓴 값도 사라집니다.

```javascript
const insets = await Nachocode.device.getSafeAreaInsets();
if (!insets.isError) {
  const root = document.documentElement;
  root.style.setProperty('--device-safe-area-top', `${insets.top}px`);
  root.style.setProperty('--device-safe-area-bottom', `${insets.bottom}px`);
}
```

:::
