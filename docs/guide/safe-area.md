---
sidebar_label: 안전 영역
pagination_label: 안전 영역 (Safe Area)
description: nachocode 안전 영역 (Safe Area) 가이드는 iOS와 Android에서 디바이스 안전 영역을 처리하는 방법을 제공합니다. 앱이 자동으로 주입하는 --safe-area-* CSS 변수가 어떤 값을 갖는지 시스템 바 설정·제스처 내비게이션·가로 모드별로 설명하고, CSS와 JavaScript로 적용하는 방법을 안내합니다.
keywords:
  [
    Safe Area,
    안전 영역,
    SafeAreaInsets,
    WindowInsets,
    노치,
    시스템 바,
    상단 배경,
    하단 배경,
    풀스크린,
    전체화면,
    제스처 내비게이션,
    홈 인디케이터,
    가로 모드,
    --safe-area-top,
    --safe-area-bottom,
    --current-app-version,
    --current-device-os,
    iOS Safe Area,
    Android Safe Area,
    nachocode Safe Area,
  ]
image: /img/docs/thumbnails/GUIDE/safe-area.png
---

# 안전 영역 (Safe Area)

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/GUIDE/safe-area.png'/>

> 🔔 **최신화 일자:** 2026-12-10

## 안전 영역 (Safe Area) 이해하기 {#understand}

**안전 영역** (**Safe Area**)은 **디바이스의 노치, 홈 인디케이터, 시스템 바 등 시스템 UI로 가려지지 않는 안전한 화면 영역**을 의미합니다.

최근 출시되는 스마트폰은 노치, 펀치홀, 다이나믹 아일랜드 등 다양한 형태의 디스플레이를 채택하고 있으며, 화면 상단과 하단에 시스템 UI 요소가 배치됩니다. 이러한 요소들로 인해 **앱의 중요한 콘텐츠나 UI가 가려질 수 있어**, 안전 영역을 고려한 레이아웃 설계가 필수적입니다.

:::tip 예시
예를 들어, iPhone X 이상 기기에서는 상단의 노치와 하단의 홈 인디케이터가 존재합니다.  
웹 화면이 이 영역까지 그려지는 경우 **안전 영역을 고려하지 않으면 중요한 버튼이나 텍스트가 노치나 홈 인디케이터에 가려져 사용자 경험이 저해**될 수 있습니다.
:::

안전 영역을 올바르게 처리하면 **모든 디바이스에서 일관되고 최적화된 사용자 경험**을 제공할 수 있으며, 앱의 UI가 시스템 요소에 의해 가려지지 않도록 보장할 수 있습니다.

---

## 플랫폼별 안전 영역 (Safe Area) 개념 {#platform-concepts}

### iOS의 Safe Area Insets {#ios-safe-area}

iOS에서 Safe Area는 **UIView의 [safeAreaInsets](https://developer.apple.com/documentation/uikit/uiview/safeareainsets) 프로퍼티**를 통해 제공됩니다.

#### Safe Area가 필요한 주요 iOS 디바이스 요소

- **노치 (Notch)** : iPhone X 이상 기기의 상단 카메라 및 센서 영역
- **다이나믹 아일랜드 (Dynamic Island)** : iPhone 14 Pro 이상 기기의 상단 인터랙티브 영역
- **홈 인디케이터 (Home Indicator)** : iPhone X 이상 기기의 하단 제스처 바

Apple은 개발자가 안전 영역을 벗어나지 않도록 레이아웃을 구성할 것을 강력히 권장합니다.

:::info iOS Safe Area 공식 문서
➡️ [**Apple Developer - Positioning content relative to the safe area**](https://developer.apple.com/documentation/uikit/positioning-content-relative-to-the-safe-area)
:::

---

### Android의 Window Insets {#android-window-insets}

Android에서는 **WindowInsets**를 통해 시스템 바와 디스플레이 컷아웃(노치, 펀치홀) 정보를 제공합니다.

#### Safe Area가 필요한 주요 Android 디바이스 요소

- **상태 바 (Status Bar)** : 화면 상단의 시간, 배터리, 네트워크 정보 표시 영역
- **네비게이션 바 (Navigation Bar)** : 화면 하단의 뒤로 가기, 홈, 최근 앱 버튼 영역
- **제스처 핸들 (Gesture Handle)** : 제스처 내비게이션을 사용하는 기기의 하단 가로 막대 영역
- **디스플레이 컷아웃 (Display Cutout)** : 노치, 펀치홀 등 카메라 및 센서 영역

Android는 **Edge-to-Edge 디스플레이**를 지원하며, 개발자는 [WindowInsets](https://developer.android.com/develop/ui/compose/system/insets?hl=ko)를 활용하여 시스템 UI와 겹치지 않도록 레이아웃을 조정해야 합니다.

:::info Android Window Insets 공식 문서
➡️ [**Android Developers - WindowInsets**](https://developer.android.com/develop/ui/compose/system/insets?hl=ko)
:::

---

## nachocode 앱의 시스템 바와 Safe Area {#nachocode-system-bar}

nachocode 앱은 화면 위·아래의 시스템 영역(상태 바, 홈 인디케이터, 내비게이션 바)에 **배경색을 칠할지**를 대시보드에서 정할 수 있습니다. 이 설정에 따라 **웹 화면이 시스템 영역을 비켜서 그려질지, 시스템 영역 뒤까지 그려질지**가 달라집니다.

| 설정 (**앱 디자인** > **시스템 바**) | 웹 화면의 위치                          | 안전 영역 처리                          |
| ------------------------------------ | --------------------------------------- | --------------------------------------- |
| **상단 배경** "사용"                 | 상태 바 **아래**에서 시작합니다.        | 상단은 처리할 필요가 없습니다.          |
| **상단 배경** "미사용"               | 상태 바 **뒤까지** 그려집니다.          | 상단에 안전 영역만큼 여백이 필요합니다. |
| **하단 배경** "사용"                 | 하단 시스템 영역 **위**에서 끝납니다.   | 하단은 대부분 처리할 필요가 없습니다.   |
| **하단 배경** "미사용"               | 하단 시스템 영역 **뒤까지** 그려집니다. | 하단에 안전 영역만큼 여백이 필요합니다. |

:::tip
Android에서 **제스처 내비게이션**을 쓰는 기기는 하단 배경 설정과 관계없이 웹 화면이 제스처 핸들 자리까지 그려집니다.  
자세한 내용은 [Android 제스처 내비게이션](#android-gesture-navigation)을 참고하세요.
:::

:::info 시스템 바 설정
nachocode 시스템 바에 대한 자세한 내용은 다음 링크에서 확인하세요.  
➡️ [**나쵸코드 사용자 가이드 - 시스템 바**](https://docs.nachocode.io/ko/articles/%EC%8B%9C%EC%8A%A4%ED%85%9C-%EB%B0%94-02dc2739)
:::

### 시스템 바 배경 설정 방법

1. [**나쵸코드 대시보드**](https://nachocode.io) 접속
2. **앱 디자인** > **시스템 바** 메뉴로 이동
3. **상단 바**의 **상단 배경**, **하단 바**의 **하단 배경**을 각각 "**사용**" 또는 "**미사용**"으로 선택
4. 앱 빌드 및 배포

:::note 탭 바를 사용하는 앱
탭 바를 사용하는 앱은 하단 배경이 고정됩니다. **Android는 항상 "사용"**, **iOS는 항상 "미사용"** 입니다.
:::

:::warning 배경을 "미사용"으로 설정할 때
웹 화면이 시스템 영역 뒤까지 그려지므로, **반드시 안전 영역 값을 적용하여 UI 레이아웃을 조정**해야 합니다.  
그렇지 않으면 중요한 콘텐츠가 노치, 홈 인디케이터, 시스템 바 등에 가려질 수 있습니다.
:::

---

## nachocode에서 Safe Area 처리하기 {#implementation}

nachocode는 **iOS와 Android 모두에서** 안전 영역을 처리할 수 있도록 **두 가지 방식**을 제공합니다.

| 방식                                                  | 값의 기준                                                     | 권장 용도                            |
| ----------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------ |
| [**CSS 변수 (`--safe-area-*`)**](#css-variables)      | **웹 화면이 시스템 영역과 실제로 겹치는 만큼**만 들어갑니다.  | ✅ **레이아웃 여백 처리 (권장)**     |
| [**SDK 메서드 (`getSafeAreaInsets()`)**](#sdk-method) | 앱 설정과 관계없이 **기기의 안전 영역 전체 값**을 돌려줍니다. | 기기 정보 확인 (레이아웃에는 비권장) |

:::tip 권장 사항
레이아웃 여백에는 **CSS 변수**를 사용하세요. 앱이 시스템 바 설정·기기·화면 방향에 맞는 값을 자동으로 넣어 주므로 **CSS 한 줄로 모든 경우를 처리**할 수 있습니다.
:::

---

### 1. Native Layer에서 자동 주입되는 CSS 변수 {#css-variables}

nachocode 앱은 **Native Layer에서 Safe Area 값을 자동으로 CSS 변수로 주입**합니다.  
별도의 SDK 호출 없이 **CSS에서 바로 활용**할 수 있습니다.

- _since :_ <BadgeWithVersion type="Android" version="v1.10.12" link="/docs/releases/v1/app-source/android/release-v-1-10-12" /> <BadgeWithVersion type="iOS" version="v1.10.12" link="/docs/releases/v1/app-source/ios/release-v-1-10-12" />
- _lastupdated :_ <BadgeWithVersion type="Android" version="v2.0.2" link="/docs/releases/v2/release-v-2-0#android-2-0-2" /> <BadgeWithVersion type="iOS" version="v2.0.1" link="/docs/releases/v2/release-v-2-0#ios-2-0-1" />

#### 제공되는 CSS 변수

앱은 웹페이지의 루트 요소(`<html>`)에 다음 CSS 변수를 주입합니다.

| 변수                    | 설명                                         | 예시 값           |
| ----------------------- | -------------------------------------------- | ----------------- |
| `--safe-area-top`       | 상단에서 웹 화면이 시스템 영역과 겹치는 높이 | `47px`            |
| `--safe-area-right`     | 우측에서 웹 화면이 시스템 영역과 겹치는 너비 | `0px`             |
| `--safe-area-bottom`    | 하단에서 웹 화면이 시스템 영역과 겹치는 높이 | `34px`            |
| `--safe-area-left`      | 좌측에서 웹 화면이 시스템 영역과 겹치는 너비 | `0px`             |
| `--current-app-version` | 설치된 앱의 버전 (따옴표가 포함된 문자열)    | `"1.0.0"`         |
| `--current-device-os`   | 기기 OS 구분 값                              | `android` / `ios` |

`--current-app-version`, `--current-device-os`의 사용법은 [앱 정보 CSS 변수](#app-info-variables)를 참고하세요.

#### 지원 플랫폼 {#css-supported-platform}

| 플랫폼                                                             | 지원 여부        |
| ------------------------------------------------------------------ | ---------------- |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅ 정상 동작     |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅ 정상 동작     |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌ 지원하지 않음 |

---

#### 값이 정해지는 방식 {#css-values}

`--safe-area-*` 변수에는 **웹 화면이 시스템 영역과 실제로 겹치는 방향에만 값**이 들어가고, **겹치지 않는 방향은 `0px`** 이 들어갑니다.  
앱이 이미 시스템 영역을 비켜서 웹 화면을 배치한 방향에 여백을 또 주면 빈 공간이 두 번 생기기 때문입니다.

![시스템 바 설정에 따른 --safe-area-* 값](/img/docs/safe-area/safe-area-setting-cases.svg)

| 대시보드 설정 (상단 배경 / 하단 배경) | `--safe-area-top` | `--safe-area-bottom`           |
| ------------------------------------- | ----------------- | ------------------------------ |
| 사용 / 사용                           | `0px`             | `0px` 또는 겹친 만큼의 작은 값 |
| 미사용 / 사용                         | 상태 바 높이      | `0px` 또는 겹친 만큼의 작은 값 |
| 사용 / 미사용                         | `0px`             | 하단 시스템 영역 높이          |
| 미사용 / 미사용                       | 상태 바 높이      | 하단 시스템 영역 높이          |

:::info 하단 배경을 사용해도 `0px`이 아닌 값이 들어오는 경우가 있습니다.

- **iOS** : 하단 배경 영역이 홈 인디케이터 영역보다 조금 낮게 잡혀 있어, 웹 화면이 겹치는 만큼(ex. `10px`)이 전달됩니다.
- **Android** : 제스처 내비게이션을 쓰는 기기는 제스처 핸들 높이가 전달됩니다.

따라서 **설정과 관계없이 하단 고정 요소에는 항상 `--safe-area-bottom`을 적용**해 두는 것이 안전합니다.  
필요 없는 경우에는 `0px`이 들어오므로 레이아웃이 달라지지 않습니다.
:::

##### Android 제스처 내비게이션 {#android-gesture-navigation}

Android 기기의 내비게이션 방식은 사용자가 기기 설정에서 선택합니다.

- **3버튼 내비게이션** : 하단에 뒤로 가기·홈·최근 앱 버튼 줄이 있습니다. 하단 배경을 "사용"하면 웹 화면이 버튼 줄 위에서 끝나고 `--safe-area-bottom`은 `0px`입니다.
- **제스처 내비게이션** : 하단에 얇은 핸들만 있습니다. 이 자리는 누르는 버튼이 없는 **안전 영역**(iOS의 홈 인디케이터와 같은 개념)으로 취급되어, **하단 배경 설정과 관계없이 웹 화면이 핸들 자리까지 그려지고** 핸들 높이가 `--safe-area-bottom`으로 전달됩니다.

![Android 제스처 내비게이션의 --safe-area-bottom](/img/docs/safe-area/safe-area-android-gesture.svg)

##### 가로 모드 {#landscape}

화면을 회전하면 **회전이 끝난 뒤의 화면을 기준으로** 값을 다시 계산하여 주입합니다.

- **iOS** : 가로 모드에서는 노치와 홈 인디케이터가 있는 방향에 따라 `--safe-area-left` / `--safe-area-right` / `--safe-area-bottom`에 값이 들어갑니다.
- **Android** : 컷아웃이나 내비게이션 바가 옆으로 가면 앱이 웹 화면을 그만큼 비켜서 배치하므로 `--safe-area-left` / `--safe-area-right`는 항상 `0px`입니다. 상태 바와 제스처 핸들은 가로 모드에서도 위·아래에 있어 `--safe-area-top` / `--safe-area-bottom`에 값이 들어갑니다.

![가로 모드의 --safe-area-* 값](/img/docs/safe-area/safe-area-landscape.svg)

##### 값이 갱신되는 시점 {#css-update-timing}

앱은 다음 시점마다 `<html>` 요소의 CSS 변수를 다시 설정합니다.

- 페이지 로드가 시작될 때와 완료될 때
- 시스템 바가 나타나거나 숨겨질 때
- 화면 회전이 끝났을 때

CSS에서 `var()`로 사용하면 값이 바뀔 때 레이아웃에 자동으로 반영됩니다. JavaScript에서 값을 읽어 쓰는 경우에는 [값의 변화를 감지](#example-react)하여 다시 읽어야 합니다.

:::note 내부 브라우저
앱 안에서 열리는 내부 브라우저는 웹 화면이 시스템 영역과 겹치지 않으므로 `--safe-area-*` 값이 모두 `0px`입니다.
:::

---

#### 사용 방법 {#css-how-to-use}

여백이 필요한 요소에 `var(--safe-area-*)`를 적용합니다. 두 번째 인자는 **변수가 없을 때(일반 웹 브라우저 등) 대신 쓰일 값**입니다.

```css
/* 헤더에 상단 Safe Area 적용 */
.header {
  padding-top: var(--safe-area-top, env(safe-area-inset-top, 0px));
  background-color: #fff;
}

/* 하단 네비게이션에 하단 Safe Area 적용 */
.bottom-nav {
  padding-bottom: var(--safe-area-bottom, env(safe-area-inset-bottom, 0px));
  background-color: #f0f0f0;
}

/* 전체 컨테이너에 좌우 Safe Area 적용 */
.container {
  padding-left: var(--safe-area-left, env(safe-area-inset-left, 0px));
  padding-right: var(--safe-area-right, env(safe-area-inset-right, 0px));
}

/* 모든 안전 영역을 한번에 적용 */
.fullscreen-content {
  padding-top: var(--safe-area-top, env(safe-area-inset-top, 0px));
  padding-right: var(--safe-area-right, env(safe-area-inset-right, 0px));
  padding-bottom: var(--safe-area-bottom, env(safe-area-inset-bottom, 0px));
  padding-left: var(--safe-area-left, env(safe-area-inset-left, 0px));
}
```

기존 여백에 안전 영역을 더하려면 `calc()`를 사용합니다.

```css
.fixed-button {
  /* 기본 여백 16px + 하단 안전 영역 */
  padding-bottom: calc(16px + var(--safe-area-bottom, 0px));
}
```

![하단 고정 버튼에 --safe-area-bottom 적용하기](/img/docs/safe-area/safe-area-fixed-button.svg)

:::info env() 대체 값
`env(safe-area-inset-*)`는 iOS Safari 등 일반 모바일 브라우저가 제공하는 값으로, `<meta name="viewport">`에 `viewport-fit=cover`가 있어야 값이 들어옵니다. nachocode 앱 안에서는 앱이 주입한 `--safe-area-*` 값이 우선 사용됩니다. 같은 페이지를 일반 브라우저에서 열 일이 없다면 `var(--safe-area-bottom, 0px)`처럼 `0px`을 대체 값으로 써도 됩니다.
:::

:::tip 권장 사항
CSS 변수 방식은 **별도의 JavaScript 코드 없이 CSS만으로 안전 영역을 처리**할 수 있어 가장 간편합니다.  
시스템 바 배경을 "미사용"으로 설정했거나, 화면 하단에 고정 요소가 있다면 이 방식을 우선적으로 사용하는 것을 권장합니다.
:::

---

### 2. SDK 메서드를 통한 조회 {#sdk-method}

nachocode SDK의 [`Nachocode.device.getSafeAreaInsets()`](/docs/sdk/namespaces/device#get-safe-area-insets) 메서드를 호출하여 **JavaScript로 기기의 Safe Area Insets 값을 조회**할 수 있습니다.

- _since :_ <BadgeWithVersion type="SDK" version="v1.8.0" link="/docs/releases/v1/sdk/release-v-1-8-0" />
- _lastupdated :_ <BadgeWithVersion type="SDK" version="v1.10.5" link="/docs/releases/v1/sdk/release-v-1-10-5" />

:::warning CSS 변수와 값의 기준이 다릅니다
`getSafeAreaInsets()`는 **시스템 바 배경 설정과 관계없이 기기의 안전 영역 전체 값**을 돌려줍니다.  
예를 들어 하단 배경을 "사용"하여 웹 화면이 이미 홈 인디케이터 위에서 끝나는 앱에서도 `bottom`에 홈 인디케이터 높이(ex. `34`)가 들어옵니다. 이 값을 레이아웃 여백에 그대로 더하면 **빈 공간이 두 번** 생깁니다.

레이아웃 여백에는 [CSS 변수](#css-variables)를 사용하고, SDK 값은 기기의 안전 영역 크기 자체가 필요할 때 사용하세요.
:::

![SDK 값을 그대로 적용하면 여백이 두 번 생기는 경우](/img/docs/safe-area/safe-area-double-padding.svg)

#### 지원 플랫폼 {#sdk-supported-platform}

| 플랫폼                                                             | 지원 여부        |
| ------------------------------------------------------------------ | ---------------- |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅ 정상 동작     |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅ 정상 동작     |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌ 지원하지 않음 |

#### 사용 방법 {#sdk-how-to-use}

```javascript
// 기기의 Safe Area Insets 조회
const safeAreaInsets = await Nachocode.device.getSafeAreaInsets();

if (!safeAreaInsets.isError) {
  console.log(`Top: ${safeAreaInsets.top}px`);
  console.log(`Bottom: ${safeAreaInsets.bottom}px`);
  console.log(`Left: ${safeAreaInsets.left}px`);
  console.log(`Right: ${safeAreaInsets.right}px`);
} else {
  console.error(`Safe Area Insets 조회 실패: ${safeAreaInsets.errorMessage}`);
}
```

:::caution `--safe-area-*` 변수를 덮어쓰지 마세요
SDK로 조회한 값을 CSS 변수로 쓰고 싶다면 `--device-safe-area-bottom`처럼 **다른 이름**을 사용하세요.  
`--safe-area-*` 이름으로 설정하면 앱이 주입한 값을 덮어써 위의 "빈 공간이 두 번 생기는" 문제가 생기고, 앱이 값을 다시 주입할 때 덮어쓴 값도 사라집니다.
:::

:::tip SDK 메서드 상세 정보
`getSafeAreaInsets()` 메서드에 대한 자세한 API 문서는 다음 링크에서 확인하세요.  
➡️ [**SDK 문서 - getSafeAreaInsets()**](/docs/sdk/namespaces/device#get-safe-area-insets)
:::

---

## 앱 정보 CSS 변수 {#app-info-variables}

안전 영역 변수와 같은 시점에 **앱 버전**과 **기기 OS**를 담은 CSS 변수도 함께 주입됩니다.

- _since :_ <BadgeWithVersion type="Android" version="v2.0.2" link="/docs/releases/v2/release-v-2-0#android-2-0-2" /> <BadgeWithVersion type="iOS" version="v2.0.1" link="/docs/releases/v2/release-v-2-0#ios-2-0-1" />

| 변수                    | 값                                                                       |
| ----------------------- | ------------------------------------------------------------------------ |
| `--current-app-version` | 실제 설치된 앱의 버전. **따옴표가 포함된 문자열**입니다. (ex. `"2.0.1"`) |
| `--current-device-os`   | `android` 또는 `ios`                                                     |

CSS에서는 `content` 속성으로 앱 버전을 바로 표시할 수 있습니다.

```css
/* 설정 화면 하단에 앱 버전 표시 */
.app-version::after {
  content: 'v' var(--current-app-version, '');
}
```

JavaScript에서는 `getComputedStyle()`로 읽습니다.

```javascript
function readCssVariable(name) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

// "2.0.1" 처럼 따옴표가 포함되어 있으므로 제거하여 사용합니다.
const appVersion = readCssVariable('--current-app-version').replace(
  /^"|"$/g,
  ''
);
const deviceOs = readCssVariable('--current-device-os'); // 'android' | 'ios' | ''

// OS별 스타일 분기를 위해 <html>에 클래스 추가
if (deviceOs) {
  document.documentElement.classList.add(`os-${deviceOs}`);
}
```

:::note
값은 페이지 로드가 시작·완료될 때 주입되므로, 그 이전 시점이나 일반 웹 브라우저에서는 빈 문자열(`''`)이 반환됩니다.  
SDK를 사용 중이라면 [`Nachocode.app.getCurrentAppVersion()`](/docs/sdk/namespaces/app#get-current-app-version)으로도 앱 버전을 조회할 수 있습니다.
:::

---

## 실전 활용 예제 {#examples}

### 예제 1: 풀스크린 비디오 플레이어 {#example-video}

풀스크린 비디오 플레이어를 구현할 때 컨트롤 버튼이 노치나 홈 인디케이터에 가려지지 않도록 처리

```css
.video-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: black;
}

.video-controls {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  /* 하단·좌우 Safe Area만큼 여백 추가 (가로 모드 포함) */
  padding-bottom: var(--safe-area-bottom, env(safe-area-inset-bottom, 0px));
  padding-left: var(--safe-area-left, env(safe-area-inset-left, 0px));
  padding-right: var(--safe-area-right, env(safe-area-inset-right, 0px));
  background: rgba(0, 0, 0, 0.5);
}
```

---

### 예제 2: 하단 고정 버튼 {#example-fixed-button}

화면 하단에 고정된 액션 버튼이 홈 인디케이터나 제스처 핸들에 가려지지 않도록 처리합니다.  
하단 배경을 "사용"하는 앱에서도 같은 코드를 그대로 쓸 수 있습니다. (겹치지 않으면 `0px`)

```css
.fixed-button {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  /* 기본 여백 + Safe Area 여백 */
  padding: 16px;
  padding-bottom: calc(
    16px + var(--safe-area-bottom, env(safe-area-inset-bottom, 0px))
  );
  background: #007aff;
  color: white;
}
```

---

### 예제 3: React에서 Safe Area 적용 {#example-react}

React에서도 **스타일에 CSS 변수를 그대로 사용**하는 것이 가장 간단합니다.

```jsx
function BottomActionBar({ children }) {
  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        padding: 16,
        paddingBottom: 'calc(16px + var(--safe-area-bottom, 0px))',
      }}
    >
      {children}
    </div>
  );
}
```

스크롤 위치 계산처럼 **숫자 값이 필요한 경우**에는 CSS 변수를 읽고, 앱이 값을 다시 주입할 때(회전, 시스템 바 변화 등) 함께 갱신되도록 `<html>`의 `style` 변경을 감지합니다.

```jsx
import { useEffect, useState } from 'react';

const SIDES = ['top', 'right', 'bottom', 'left'];

function readSafeArea() {
  if (typeof document === 'undefined') {
    return { top: 0, right: 0, bottom: 0, left: 0 };
  }
  const style = getComputedStyle(document.documentElement);
  return Object.fromEntries(
    SIDES.map(side => [
      side,
      parseFloat(style.getPropertyValue(`--safe-area-${side}`)) || 0,
    ])
  );
}

export function useSafeArea() {
  const [safeArea, setSafeArea] = useState(readSafeArea);

  useEffect(() => {
    // 앱은 <html>의 style에 변수를 설정하므로, style 속성 변경을 감지합니다.
    const observer = new MutationObserver(() => setSafeArea(readSafeArea()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style'],
    });
    setSafeArea(readSafeArea());
    return () => observer.disconnect();
  }, []);

  return safeArea;
}

// 사용 예
function App() {
  const safeArea = useSafeArea();
  return <p>하단 안전 영역: {safeArea.bottom}px</p>;
}
```

---

### 예제 4: CSS 변수를 활용한 전체 레이아웃 {#example-layout}

네이티브에서 자동 주입되는 CSS 변수를 활용한 전체 레이아웃 구성  
상단·하단 배경을 모두 "미사용"으로 설정한 풀스크린 앱에서도, "사용"으로 설정한 앱에서도 같은 코드로 동작합니다.

```html
<!DOCTYPE html>
<html>
  <head>
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, viewport-fit=cover"
    />
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      }

      .app-container {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      }

      /* 헤더 - 상단 Safe Area 적용 */
      .header {
        padding-top: var(--safe-area-top, env(safe-area-inset-top, 0px));
        padding-left: var(--safe-area-left, env(safe-area-inset-left, 0px));
        padding-right: var(--safe-area-right, env(safe-area-inset-right, 0px));
        background: #007aff;
        color: white;
        padding-bottom: 16px;
      }

      .header h1 {
        padding: 16px;
        padding-top: 8px;
      }

      /* 메인 콘텐츠 - 좌우 Safe Area 적용 */
      .main-content {
        flex: 1;
        padding-left: calc(
          16px + var(--safe-area-left, env(safe-area-inset-left, 0px))
        );
        padding-right: calc(
          16px + var(--safe-area-right, env(safe-area-inset-right, 0px))
        );
        padding-top: 16px;
        padding-bottom: 16px;
      }

      /* 하단 네비게이션 - 하단 Safe Area 적용 */
      .bottom-nav {
        display: flex;
        justify-content: space-around;
        padding: 12px;
        padding-bottom: calc(
          12px + var(--safe-area-bottom, env(safe-area-inset-bottom, 0px))
        );
        padding-left: calc(
          12px + var(--safe-area-left, env(safe-area-inset-left, 0px))
        );
        padding-right: calc(
          12px + var(--safe-area-right, env(safe-area-inset-right, 0px))
        );
        background: #f0f0f0;
        border-top: 1px solid #ddd;
      }

      .nav-item {
        padding: 8px 16px;
        cursor: pointer;
      }
    </style>
  </head>
  <body>
    <div class="app-container">
      <header class="header">
        <h1>nachocode 앱</h1>
      </header>

      <main class="main-content">
        <h2>Safe Area가 적용된 풀스크린 앱</h2>
        <p>모든 디바이스에서 최적화된 레이아웃을 제공합니다.</p>
      </main>

      <nav class="bottom-nav">
        <div class="nav-item">홈</div>
        <div class="nav-item">검색</div>
        <div class="nav-item">설정</div>
      </nav>
    </div>
  </body>
</html>
```

---

## 주의사항 {#cautions}

### 1. 웹 환경에서는 지원되지 않음

Safe Area CSS 변수와 SDK 메서드는 **네이티브 앱 환경 (Android, iOS)에서만** 동작합니다.  
웹 브라우저에서는 `--safe-area-*` 변수가 주입되지 않으므로 `var()`의 두 번째 인자(대체 값)가 사용됩니다. SDK를 사용할 때는 환경 체크를 통해 네이티브 앱에서만 호출하세요.

```javascript
// 네이티브 앱 환경에서만 SDK 호출
if (Nachocode.env.isApp()) {
  const safeArea = await Nachocode.device.getSafeAreaInsets();
  // Safe Area 처리
}
```

---

### 2. 단위는 픽셀(px)

Safe Area 값은 **픽셀(px) 단위**로 제공됩니다.
iOS의 포인트(pt), Android의 dp 값을 그대로 CSS 픽셀로 쓸 수 있도록 변환되어 있으므로, 별도의 변환 없이 사용하면 됩니다.

```css
/* 올바른 사용법 */
.header {
  padding-top: var(--safe-area-top); /* px 단위로 적용 */
}
```

:::warning 주의

값을 `px`로 그대로 쓰기 위해서는 반드시 올바른 **Viewport 메타 태그**가 설정되어 있어야 합니다.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

이 태그가 누락되면 크기가 축소되거나 왜곡될 수 있습니다.

:::

---

### 3. 시스템 바 설정과 관계없이 변수를 적용해 두세요

`--safe-area-*` 변수는 **웹 화면이 시스템 영역과 겹치지 않으면 `0px`** 이므로, 시스템 바 배경을 "사용"하는 앱에 적용해도 레이아웃이 달라지지 않습니다.  
반면 Android 제스처 내비게이션, iOS 하단 배경 영역처럼 **설정만으로는 예상하기 어려운 겹침**이 있으므로, 화면 가장자리에 붙는 요소(헤더, 하단 고정 버튼, 하단 메뉴 등)에는 항상 변수를 적용해 두는 것을 권장합니다.

---

### 4. 여백을 두 번 더하지 마세요

- SDK `getSafeAreaInsets()` 값과 `--safe-area-*` 변수를 **함께 더하지** 마세요.
- `<html>` 요소의 `--safe-area-*` 변수를 **직접 덮어쓰지** 마세요. 앱이 페이지 로드·회전 시점마다 값을 다시 주입하므로 덮어쓴 값은 유지되지 않습니다.
- `document.documentElement.style.cssText = ...`처럼 `<html>`의 `style` 속성 전체를 교체하면 주입된 변수도 지워집니다. 개별 속성만 변경하세요.

---

### 5. 앱소스 버전에 따라 값의 기준이 다릅니다

"겹칠 때만 값을 넣는" 방식은 **Android 앱소스 v2.0.2**, **iOS 앱소스 v2.0.1**부터 적용됩니다.

| 앱소스 버전                      | `--safe-area-*` 값                                                    |
| -------------------------------- | --------------------------------------------------------------------- |
| Android v2.0.2 / iOS v2.0.1 이상 | 웹 화면이 시스템 영역과 **실제로 겹치는 만큼**만 들어갑니다.          |
| 그 이전 버전                     | 웹 화면과 겹치는지와 관계없이 **기기의 시스템 영역 값**이 들어갑니다. |

이전 버전 앱에서는 배경을 "사용"하는 방향에도 값이 들어가 여백이 두 번 생길 수 있었습니다. 최신 앱소스로 다시 빌드하면 위의 문제 없이 같은 CSS를 그대로 사용할 수 있습니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **Android 앱 빌드** 또는 **iOS 앱 빌드** > **새 버전 만들기**
:::

---

### 6. 디바이스별 테스트 필수

Safe Area는 디바이스마다 다를 수 있으므로, **다양한 디바이스와 설정에서 테스트**하는 것이 중요합니다.

#### 테스트 권장 디바이스

- **iOS**: iPhone X 이상 (노치 있는 기기), iPhone 14 Pro 이상 (다이나믹 아일랜드), 가로 모드
- **Android**: 노치/펀치홀이 있는 기기, 3버튼 내비게이션과 제스처 내비게이션 각각, 폴더블 기기 (접은 상태·펼친 상태), 가로 모드

#### 실제 값 확인하기

원격 디버깅(Android: Chrome `chrome://inspect`, iOS: Safari 웹 속성)으로 앱의 웹 화면에 연결한 뒤, 콘솔에서 주입된 값을 직접 확인할 수 있습니다.

```javascript
const style = getComputedStyle(document.documentElement);
['top', 'right', 'bottom', 'left'].forEach(side => {
  console.log(side, style.getPropertyValue(`--safe-area-${side}`));
});
```

---

## 릴리즈 정보 {#releases}

Safe Area 기능은 다음 버전부터 지원됩니다.

### SDK

- **iOS 지원**: <BadgeWithVersion type="SDK" version="v1.8.0" link="/docs/releases/v1/sdk/release-v-1-8-0" />
- **Android 지원 추가**: <BadgeWithVersion type="SDK" version="v1.10.5" link="/docs/releases/v1/sdk/release-v-1-10-5" />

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
