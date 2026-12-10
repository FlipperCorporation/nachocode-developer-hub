---
sidebar_position: 1
sidebar_label: 이해하기
pagination_label: 안전 영역 (Safe Area) 이해하기
description: nachocode 안전 영역 (Safe Area) 가이드는 iOS와 Android에서 디바이스 안전 영역을 처리하는 방법을 제공합니다. 안전 영역의 개념과 nachocode 앱의 시스템 바 설정에 따라 웹 화면이 어디까지 그려지는지 설명하고, CSS 변수와 SDK 메서드 중 어떤 방식을 써야 하는지 안내합니다.
keywords:
  [
    Safe Area,
    안전 영역,
    SafeAreaInsets,
    WindowInsets,
    노치,
    다이나믹 아일랜드,
    홈 인디케이터,
    시스템 바,
    상단 배경,
    하단 배경,
    풀스크린,
    전체화면,
    iOS Safe Area,
    Android Safe Area,
    nachocode Safe Area,
  ]
image: /img/docs/thumbnails/GUIDE/safe-area.png
---

# 안전 영역 (Safe Area) 이해하기

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/GUIDE/safe-area.png'/>

> 🔔 **최신화 일자:** 2026-12-11

## 안전 영역 (Safe Area) 이해하기 {#understand}

**안전 영역** (**Safe Area**)은 **디바이스의 노치, 홈 인디케이터, 시스템 바 등 시스템 UI로 가려지지 않는 안전한 화면 영역**을 의미합니다.

최근 출시되는 스마트폰은 노치, 펀치홀, 다이나믹 아일랜드 등 다양한 형태의 디스플레이를 채택하고 있으며, 화면 상단과 하단에 시스템 UI 요소가 배치됩니다. 이러한 요소들로 인해 **앱의 중요한 콘텐츠나 UI가 가려질 수 있어**, 안전 영역을 고려한 레이아웃 설계가 필수적입니다.

![안전 영역 (Safe Area) 개념 — iOS와 Android의 시스템 영역](/img/docs/safe-area/safe-area-concept.svg)

:::tip 예시
예를 들어, iPhone X 이상 기기에서는 상단의 노치(다이나믹 아일랜드)와 하단의 홈 인디케이터가 존재합니다.  
웹 화면이 이 영역까지 그려지는 경우 **안전 영역을 고려하지 않으면 중요한 버튼이나 텍스트가 가려져 사용자 경험이 저해**될 수 있습니다.
:::

---

## 플랫폼별 안전 영역 (Safe Area) 개념 {#platform-concepts}

### iOS의 Safe Area Insets {#ios-safe-area}

iOS에서 Safe Area는 **UIView의 [safeAreaInsets](https://developer.apple.com/documentation/uikit/uiview/safeareainsets) 프로퍼티**를 통해 제공됩니다.

- **노치 (Notch)** : iPhone X 이상 기기의 상단 카메라 및 센서 영역
- **다이나믹 아일랜드 (Dynamic Island)** : iPhone 14 Pro 이상 기기의 상단 인터랙티브 영역
- **홈 인디케이터 (Home Indicator)** : iPhone X 이상 기기의 하단 제스처 바

:::info iOS Safe Area 공식 문서
➡️ [**Apple Developer - Positioning content relative to the safe area**](https://developer.apple.com/documentation/uikit/positioning-content-relative-to-the-safe-area)
:::

### Android의 Window Insets {#android-window-insets}

Android에서는 **WindowInsets**를 통해 시스템 바와 디스플레이 컷아웃(노치, 펀치홀) 정보를 제공합니다.

- **상태 바 (Status Bar)** : 화면 상단의 시간, 배터리, 네트워크 정보 표시 영역
- **내비게이션 바 (Navigation Bar)** : 화면 하단의 뒤로 가기, 홈, 최근 앱 버튼 영역
- **제스처 핸들 (Gesture Handle)** : 제스처 내비게이션을 사용하는 기기의 하단 가로 막대 영역
- **디스플레이 컷아웃 (Display Cutout)** : 노치, 펀치홀 등 카메라 및 센서 영역

:::info Android Window Insets 공식 문서
➡️ [**Android Developers - WindowInsets**](https://developer.android.com/develop/ui/compose/system/insets?hl=ko)
:::

---

## nachocode 앱의 시스템 바와 Safe Area {#nachocode-system-bar}

nachocode 앱은 화면 위·아래의 시스템 영역에 **배경색을 칠할지**를 대시보드에서 정할 수 있습니다.  
이 설정에 따라 **웹 화면이 시스템 영역을 비켜서 그려질지, 시스템 영역 뒤까지 그려질지**가 달라지고, 웹에서 안전 영역을 처리해야 하는지도 달라집니다.

### 상단 배경 {#top-background}

- **사용** : 상태 바에 배경색이 칠해지고, 웹 화면은 **상태 바 아래**에서 시작합니다. 상단은 처리할 필요가 없습니다.
- **미사용** : 웹 화면이 **상태 바 뒤까지** 그려집니다. 상단에 안전 영역만큼 여백이 필요합니다.

![상단 배경 설정에 따른 --safe-area-top 값](/img/docs/safe-area/safe-area-top-background.svg)

### 하단 배경 {#bottom-background}

- **사용** : 하단 시스템 영역에 배경색이 칠해지고, 웹 화면은 **그 위**에서 끝납니다. 하단은 대부분 처리할 필요가 없습니다.
- **미사용** : 웹 화면이 **홈 인디케이터·내비게이션 바 뒤까지** 그려집니다. 하단에 안전 영역만큼 여백이 필요합니다.

![하단 배경 설정에 따른 --safe-area-bottom 값](/img/docs/safe-area/safe-area-bottom-background.svg)

:::tip
Android에서 **제스처 내비게이션**을 쓰는 기기는 하단 배경 설정과 관계없이 웹 화면이 제스처 핸들 자리까지 그려집니다.  
자세한 내용은 [CSS 변수로 처리하기 - Android 제스처 내비게이션](./safe-area-css-variables.md#android-gesture-navigation)을 참고하세요.
:::

### 설정 방법 {#system-bar-settings}

1. [**나쵸코드 대시보드**](https://nachocode.io) 접속
2. **앱 디자인** > **시스템 바** 메뉴로 이동
3. **상단 바**의 **상단 배경**, **하단 바**의 **하단 배경**을 각각 "**사용**" 또는 "**미사용**"으로 선택
4. 앱 빌드 및 배포

:::note 탭 바를 사용하는 앱
탭 바를 사용하는 앱은 하단 배경이 고정됩니다. **Android는 항상 "사용"**, **iOS는 항상 "미사용"** 입니다.
:::

:::info 시스템 바 설정
nachocode 시스템 바에 대한 자세한 내용은 다음 링크에서 확인하세요.  
➡️ [**나쵸코드 사용자 가이드 - 시스템 바**](https://docs.nachocode.io/ko/articles/%EC%8B%9C%EC%8A%A4%ED%85%9C-%EB%B0%94-02dc2739)
:::

:::warning 배경을 "미사용"으로 설정할 때
웹 화면이 시스템 영역 뒤까지 그려지므로, **반드시 안전 영역 값을 적용하여 UI 레이아웃을 조정**해야 합니다.  
그렇지 않으면 중요한 콘텐츠가 노치, 홈 인디케이터, 시스템 바 등에 가려질 수 있습니다.
:::

---

## nachocode에서 Safe Area 처리하기 {#implementation}

nachocode는 **iOS와 Android 모두에서** 안전 영역을 처리할 수 있도록 **두 가지 방식**을 제공합니다.

| 방식                                                           | 값의 기준                                                     | 권장 용도                            |
| -------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------ |
| [**CSS 변수 (`--safe-area-*`)**](./safe-area-css-variables.md) | **웹 화면이 시스템 영역과 실제로 겹치는 만큼**만 들어갑니다.  | ✅ **레이아웃 여백 처리 (권장)**     |
| [**SDK 메서드 (`getSafeAreaInsets()`)**](./safe-area-sdk.md)   | 앱 설정과 관계없이 **기기의 안전 영역 전체 값**을 돌려줍니다. | 기기 정보 확인 (레이아웃에는 비권장) |

:::tip 권장 사항
레이아웃 여백에는 **CSS 변수**를 사용하세요. 앱이 시스템 바 설정·기기·화면 방향에 맞는 값을 자동으로 넣어 주므로 **CSS 한 줄로 모든 경우를 처리**할 수 있습니다.

```css
.fixed-button {
  padding-bottom: calc(16px + var(--safe-area-bottom, 0px));
}
```

:::

### 이어서 읽기 {#next-steps}

| 문서                                                    | 내용                                                                                                                     |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [**CSS 변수로 처리하기**](./safe-area-css-variables.md) | `--safe-area-*` 변수 목록, 설정·제스처 내비게이션·가로 모드별 값, 적용 방법, 앱 버전·OS별로 스타일을 나누는 앱 정보 변수 |
| [**SDK로 조회하기**](./safe-area-sdk.md)                | `getSafeAreaInsets()` 사용법과 CSS 변수와의 차이                                                                         |
| [**실전 예제**](./safe-area-examples.md)                | 하단 고정 버튼, 풀스크린 비디오, React, 전체 레이아웃, 앱 버전·OS별 적용 예제와 주의사항·테스트 방법                     |

---

## 릴리즈 정보 {#releases}

### SDK

- **`getSafeAreaInsets()` iOS 지원**: <BadgeWithVersion type="SDK" version="v1.8.0" link="/docs/releases/v1/sdk/release-v-1-8-0" />
- **`getSafeAreaInsets()` Android 지원 추가**: <BadgeWithVersion type="SDK" version="v1.10.5" link="/docs/releases/v1/sdk/release-v-1-10-5" />

### App Source

- **CSS 변수 자동 주입**: <BadgeWithVersion type="Android" version="v1.10.12" link="/docs/releases/v1/app-source/android/release-v-1-10-12" /> <BadgeWithVersion type="iOS" version="v1.10.12" link="/docs/releases/v1/app-source/ios/release-v-1-10-12" />
- **겹치는 만큼만 값 전달, 앱 정보 CSS 변수 추가**: <BadgeWithVersion type="Android" version="v2.0.2" link="/docs/releases/v2/release-v-2-0#android-2-0-2" /> <BadgeWithVersion type="iOS" version="v2.0.1" link="/docs/releases/v2/release-v-2-0#ios-2-0-1" />
- **화면 회전 후 재계산**: <BadgeWithVersion type="iOS" version="v2.0.1" link="/docs/releases/v2/release-v-2-0#ios-2-0-1" />
- **제스처 핸들을 안전 영역으로 처리**: <BadgeWithVersion type="Android" version="v2.0.2" link="/docs/releases/v2/release-v-2-0#android-2-0-2" />

---

:::tip 기술 지원
nachocode 팀은 여러분의 성공적인 프로젝트 구현을 위해 항상 도움을 준비하고 있습니다.  
Safe Area 처리와 관련된 기술적인 질문이나 피드백이 있다면 언제든지 [**support@nachocode.io**](mailto:support@nachocode.io)에 **이메일**을 보내주세요.
:::
