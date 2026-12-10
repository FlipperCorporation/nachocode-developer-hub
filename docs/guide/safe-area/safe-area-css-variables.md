---
sidebar_position: 2
sidebar_label: CSS 변수로 처리하기
pagination_label: 안전 영역 CSS 변수로 처리하기
description: nachocode 앱이 웹페이지에 자동으로 주입하는 --safe-area-* CSS 변수의 값이 시스템 바 설정, Android 제스처 내비게이션, 가로 모드에 따라 어떻게 정해지는지 설명하고, CSS로 안전 영역을 적용하는 방법과, 앱 버전·OS를 담은 --current-app-version, --current-device-os 변수로 JavaScript 없이 버전·OS별 스타일을 나누는 방법을 안내합니다.
keywords:
  [
    Safe Area,
    안전 영역,
    CSS 변수,
    --safe-area-top,
    --safe-area-bottom,
    --safe-area-left,
    --safe-area-right,
    --current-app-version,
    --current-device-os,
    제스처 내비게이션,
    가로 모드,
    env(safe-area-inset-bottom),
    스타일 쿼리,
    '@container style',
  ]
image: /img/docs/thumbnails/GUIDE/safe-area.png
---

# 안전 영역 CSS 변수로 처리하기

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/GUIDE/safe-area.png'/>

> 🔔 **최신화 일자:** 2026-12-11

nachocode 앱은 **Native Layer에서 Safe Area 값을 자동으로 CSS 변수로 주입**합니다.  
별도의 SDK 호출 없이 **CSS에서 바로 활용**할 수 있어, 안전 영역을 처리할 때 가장 먼저 권장하는 방식입니다.

:::tip 먼저 읽어보세요
시스템 바 설정에 따라 웹 화면이 어디까지 그려지는지는 [**안전 영역 이해하기**](./safe-area-overview.md#nachocode-system-bar)에서 설명합니다.
:::

---

## 제공되는 CSS 변수 {#css-variables}

- _since :_ <BadgeWithVersion type="Android" version="v1.10.12" link="/docs/releases/v1/app-source/android/release-v-1-10-12" /> <BadgeWithVersion type="iOS" version="v1.10.12" link="/docs/releases/v1/app-source/ios/release-v-1-10-12" />
- _lastupdated :_ <BadgeWithVersion type="Android" version="v2.0.2" link="/docs/releases/v2/release-v-2-0#android-2-0-2" /> <BadgeWithVersion type="iOS" version="v2.0.1" link="/docs/releases/v2/release-v-2-0#ios-2-0-1" />

앱은 웹페이지의 루트 요소(`<html>`)에 다음 CSS 변수를 주입합니다.

| 변수                    | 설명                                         | 예시 값           |
| ----------------------- | -------------------------------------------- | ----------------- |
| `--safe-area-top`       | 상단에서 웹 화면이 시스템 영역과 겹치는 높이 | `59px`            |
| `--safe-area-right`     | 우측에서 웹 화면이 시스템 영역과 겹치는 너비 | `0px`             |
| `--safe-area-bottom`    | 하단에서 웹 화면이 시스템 영역과 겹치는 높이 | `34px`            |
| `--safe-area-left`      | 좌측에서 웹 화면이 시스템 영역과 겹치는 너비 | `0px`             |
| `--current-app-version` | 설치된 앱의 버전 (따옴표가 포함된 문자열)    | `"1.0.0"`         |
| `--current-device-os`   | 기기 OS 구분 값                              | `android` / `ios` |

:::info 앱 정보 CSS 변수
`--current-app-version`, `--current-device-os`는 CSS만으로 앱 버전·OS를 구분할 때 사용합니다.

➡️ [앱 정보 CSS 변수](#app-info-variables)
:::

### 지원 플랫폼 {#css-supported-platform}

| 플랫폼                                                             | 지원 여부        |
| ------------------------------------------------------------------ | ---------------- |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅ 정상 동작     |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅ 정상 동작     |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌ 지원하지 않음 |

웹 브라우저에서는 변수가 주입되지 않으므로, `var()`의 두 번째 인자(대체 값)가 사용됩니다.

---

## 값이 정해지는 방식 {#css-values}

`--safe-area-*` 변수에는 **웹 화면이 시스템 영역과 실제로 겹치는 방향에만 값**이 들어가고, **겹치지 않는 방향은 `0px`** 이 들어갑니다.  
앱이 이미 시스템 영역을 비켜서 웹 화면을 배치한 방향에 여백을 또 주면 빈 공간이 두 번 생기기 때문입니다.

| 대시보드 설정 (상단 배경 / 하단 배경) | `--safe-area-top` | `--safe-area-bottom`           |
| ------------------------------------- | ----------------- | ------------------------------ |
| 사용 / 사용                           | `0px`             | `0px` 또는 겹친 만큼의 작은 값 |
| 미사용 / 사용                         | 상태 바 높이      | `0px` 또는 겹친 만큼의 작은 값 |
| 사용 / 미사용                         | `0px`             | 하단 시스템 영역 높이          |
| 미사용 / 미사용                       | 상태 바 높이      | 하단 시스템 영역 높이          |

설정별로 웹 화면이 그려지는 모습은 [**안전 영역 이해하기 - 시스템 바와 Safe Area**](./safe-area-overview.md#nachocode-system-bar)의 그림을 참고하세요.

:::info 하단 배경을 사용해도 `0px`이 아닌 값이 들어오는 경우가 있습니다.

- **iOS** : 하단 배경 영역이 홈 인디케이터 영역보다 조금 낮게 잡혀 있어, 웹 화면이 겹치는 만큼(ex. `10px`)이 전달됩니다.
- **Android** : 제스처 내비게이션을 쓰는 기기는 제스처 핸들 높이가 전달됩니다.

따라서 **설정과 관계없이 하단 고정 요소에는 항상 `--safe-area-bottom`을 적용**해 두는 것이 안전합니다.  
필요 없는 경우에는 `0px`이 들어오므로 레이아웃이 달라지지 않습니다.
:::

### Android 제스처 내비게이션 {#android-gesture-navigation}

Android 기기의 내비게이션 방식은 사용자가 기기 설정에서 선택합니다.

- **3버튼 내비게이션** : 하단에 뒤로 가기·홈·최근 앱 버튼 줄이 있습니다. 하단 배경을 "사용"하면 웹 화면이 버튼 줄 위에서 끝나고 `--safe-area-bottom`은 `0px`입니다.
- **제스처 내비게이션** : 하단에 얇은 핸들만 있습니다. 이 자리는 누르는 버튼이 없는 **안전 영역**(iOS의 홈 인디케이터와 같은 개념)으로 취급되어, **하단 배경 설정과 관계없이 웹 화면이 핸들 자리까지 그려지고** 핸들 높이가 `--safe-area-bottom`으로 전달됩니다.

![Android 제스처 내비게이션의 --safe-area-bottom 값](/img/docs/safe-area/safe-area-android-gesture.svg)

### 가로 모드 {#landscape}

화면을 회전하면 **회전이 끝난 뒤의 화면을 기준으로** 값을 다시 계산하여 주입합니다.

- **iOS** : 가로 모드에서는 다이나믹 아일랜드(노치)와 홈 인디케이터가 있는 방향에 따라 `--safe-area-left` / `--safe-area-right` / `--safe-area-bottom`에 값이 들어갑니다.
- **Android** : 컷아웃이나 내비게이션 바가 옆으로 가면 앱이 웹 화면을 그만큼 비켜서 배치하므로 `--safe-area-left` / `--safe-area-right`는 항상 `0px`입니다. 상태 바와 제스처 핸들은 가로 모드에서도 위·아래에 있어 `--safe-area-top` / `--safe-area-bottom`에 값이 들어갑니다.

![가로 모드의 --safe-area-* 값](/img/docs/safe-area/safe-area-landscape.svg)

### 값이 갱신되는 시점 {#css-update-timing}

앱은 다음 시점마다 `<html>` 요소의 CSS 변수를 다시 설정합니다.

- 페이지 로드가 시작될 때와 완료될 때
- 시스템 바가 나타나거나 숨겨질 때
- 화면 회전이 끝났을 때

CSS에서 `var()`로 사용하면 값이 바뀔 때 레이아웃에 자동으로 반영됩니다. JavaScript에서 값을 읽어 쓰는 경우에는 [값의 변화를 감지](./safe-area-examples.md#example-react)하여 다시 읽어야 합니다.

:::info 내부 브라우저
앱 안에서 열리는 내부 브라우저는 웹 화면이 시스템 영역과 겹치지 않으므로 `--safe-area-*` 값이 모두 `0px`입니다.
:::

---

## 사용 방법 {#css-how-to-use}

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
`env(safe-area-inset-*)`는 iOS Safari 등 일반 모바일 브라우저가 제공하는 값으로, `<meta name="viewport">`에 `viewport-fit=cover`가 있어야 값이 들어옵니다.  
nachocode 앱 안에서는 앱이 주입한 `--safe-area-*` 값이 우선 사용됩니다. 같은 페이지를 일반 브라우저에서 열 일이 없다면 `var(--safe-area-bottom, 0px)`처럼 `0px`을 대체 값으로 써도 됩니다.
:::

더 많은 활용 방법은 [**실전 예제**](./safe-area-examples.md)를 참고하세요.

---

## 앱 정보 CSS 변수 {#app-info-variables}

- _since :_ <BadgeWithVersion type="Android" version="v2.0.2" link="/docs/releases/v2/release-v-2-0#android-2-0-2" /> <BadgeWithVersion type="iOS" version="v2.0.1" link="/docs/releases/v2/release-v-2-0#ios-2-0-1" />

안전 영역 변수와 같은 시점에 **앱 버전**과 **기기 OS**를 담은 CSS 변수도 함께 주입됩니다.  
이 변수는 **JavaScript를 거치지 않고 CSS만으로 앱 버전이나 OS를 구분**하여, 안전 영역 여백 등의 스타일을 다르게 적용할 수 있도록 제공됩니다.

| 변수                    | 값                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------- |
| `--current-app-version` | 설치된 앱의 버전 (대시보드에서 빌드한 앱 버전). **따옴표가 포함된 문자열**입니다. (ex. `"1.0.0"`) |
| `--current-device-os`   | `android` 또는 `ios`                                                                              |

### 이런 경우에 활용하세요 {#app-info-use-cases}

- **앱 버전에 따라 시스템 바 설정이 달라진 경우**  
  ex. `1.2.0` 버전까지는 상단 배경을 "사용"하다가 `1.3.0` 버전부터 "미사용"으로 바꾸었다면, 아직 업데이트하지 않은 사용자의 이전 버전 앱과 새 버전 앱이 같은 웹페이지를 엽니다. 이때 **새 버전 앱에서만** 헤더에 상단 안전 영역을 적용해야 합니다.
- **Android와 iOS의 시스템 바 설정이 다른 경우**  
  ex. Android는 상단 배경을 "사용"하고 iOS는 "미사용"으로 설정했다면, **iOS에서만** 헤더가 상태 바 뒤까지 이어지도록 디자인을 다르게 둘 수 있습니다.

:::tip `--safe-area-*` 변수만으로 충분한 경우
최신 앱소스로 빌드한 앱끼리는 `--safe-area-*` 값이 설정에 맞게 `0px` 또는 겹치는 높이로 들어오므로, 여백만 다르다면 `var(--safe-area-*)`를 그대로 써도 됩니다.

앱 정보 변수는 **이전 앱소스로 빌드되어 기기 값이 그대로 들어오는 버전이 남아 있을 때**, 또는 **여백 외의 디자인(헤더 배경, 높이 등)까지 버전·OS별로 다르게 둘 때** 활용하세요.

➡️ [앱소스 버전에 따른 차이](#css-app-source-version)
:::

### CSS 스타일 쿼리로 구분하기 {#app-info-style-queries}

CSS의 **스타일 쿼리**(`@container style(...)`)를 사용하면 변수 값에 따라 스타일을 나눌 수 있습니다.

#### OS별로 다르게 적용 {#app-info-by-os}

```css
/* 기본 (Android): 상단 배경 "사용" → 앱이 상태 바를 비켜 주므로 여백 없음 */
.header {
  padding-top: 0;
  background: #fff;
}

/* iOS: 상단 배경 "미사용" → 헤더 배경을 상태 바 뒤까지 잇고, 내용은 상태 바 아래로 */
@container style(--current-device-os: ios) {
  .header {
    padding-top: var(--safe-area-top, 0px);
    background: #f96d32;
  }
}
```

#### 앱 버전별로 다르게 적용 {#app-info-by-version}

```css
/* 기본: 이전 버전 앱 (상단 배경 "사용") */
.header {
  padding-top: 0;
}

/* 1.3.0 버전부터 상단 배경 "미사용" → 상단 안전 영역 적용 */
@container style(--current-app-version: "1.3.0") or
  style(--current-app-version: "1.3.1") {
  .header {
    padding-top: var(--safe-area-top, 0px);
  }
}
```

:::info 스타일 쿼리 작성 규칙

- **`<html>`이 아닌 하위 요소**(`body` 포함)에 적용됩니다. 조건은 요소의 부모가 가진 변수 값으로 판단하는데, 앱은 변수를 `<html>`에 넣고 하위 요소가 이를 물려받기 때문입니다.
- `--current-app-version`은 큰따옴표가 포함된 문자열이므로 조건에도 **큰따옴표를 붙여** `"1.3.0"`처럼 씁니다. 작은따옴표(`'1.3.0'`)로 쓰면 일치하지 않습니다. `--current-device-os`는 따옴표 없이 `ios`, `android`로 씁니다.
- **값이 정확히 같을 때만** 일치합니다. "1.3.0 이상"처럼 크기를 비교할 수 없으므로, 여러 버전은 `or`로 나열합니다.
- 앱 정보 변수가 없는 **이전 앱소스로 빌드된 앱은 어떤 조건에도 일치하지 않습니다.** 기본 스타일을 이전 앱 기준으로 작성하고, 새 버전용 스타일을 조건 안에 작성하세요.

:::

:::warning 지원 환경
스타일 쿼리는 **Android System WebView 111 이상**, **iOS 18 이상**에서 동작합니다. 이보다 낮은 환경에서는 조건이 무시되어 **기본 스타일만 적용**됩니다.  
낮은 OS 사용자까지 정확히 구분해야 한다면 아래의 [JavaScript 대비 방법](#app-info-javascript)을 함께 사용하세요.
:::

### 지원하지 않는 환경 대비 (JavaScript) {#app-info-javascript}

변수 값을 읽어 `<html>`에 `data-*` 속성으로 옮겨 두면, 모든 환경에서 속성 선택자로 구분할 수 있습니다. JavaScript에서는 "1.3.0 이상"처럼 **버전 크기 비교**도 할 수 있습니다.

```javascript
function compareVersion(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function syncAppInfo() {
  const root = document.documentElement;
  const style = getComputedStyle(root);
  // "1.3.0" 처럼 따옴표가 포함되어 있으므로 제거합니다.
  const version = style
    .getPropertyValue('--current-app-version')
    .trim()
    .replace(/^["']|["']$/g, '');
  const os = style.getPropertyValue('--current-device-os').trim();

  if (os) root.dataset.os = os;
  if (version) {
    root.dataset.topOverlay =
      compareVersion(version, '1.3.0') >= 0 ? 'true' : 'false';
  }
}

// 앱이 페이지 로드 시점에 변수를 주입하므로, <html>의 style 변경을 감지하여 다시 읽습니다.
new MutationObserver(syncAppInfo).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['style'],
});
syncAppInfo();
```

```css
html[data-os='ios'] .header {
  background: #f96d32;
}

html[data-top-overlay='true'] .header {
  padding-top: var(--safe-area-top, 0px);
}
```

### 앱 버전 표시하기 {#app-info-display}

`--current-app-version`은 문자열이므로 `content` 속성으로 화면에 바로 표시할 수도 있습니다.

```css
/* 설정 화면 하단에 앱 버전 표시 */
.app-version::after {
  content: 'v' var(--current-app-version, '');
}
```

:::info

- 변수는 페이지 로드가 시작·완료될 때 주입됩니다. 주입 전이나 일반 웹 브라우저에서는 변수가 없으므로 **기본 스타일**이 적용됩니다.
- SDK를 사용 중이라면 [`Nachocode.app.getCurrentAppVersion()`](/docs/sdk/namespaces/app#get-current-app-version)으로도 앱 버전을 조회할 수 있습니다.

:::

---

## 주의사항 {#css-cautions}

### 단위는 픽셀(px) {#css-unit}

Safe Area 값은 **픽셀(px) 단위**로 제공됩니다.  
iOS의 포인트(pt), Android의 dp 값을 그대로 CSS 픽셀로 쓸 수 있도록 변환되어 있으므로, 별도의 변환 없이 사용하면 됩니다.

:::warning 주의

값을 `px`로 그대로 쓰기 위해서는 반드시 올바른 **Viewport 메타 태그**가 설정되어 있어야 합니다.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

이 태그가 누락되면 크기가 축소되거나 왜곡될 수 있습니다.

:::

### 변수를 덮어쓰지 마세요 {#css-do-not-overwrite}

- `<html>` 요소의 `--safe-area-*` 변수를 **직접 덮어쓰지** 마세요. 앱이 페이지 로드·회전 시점마다 값을 다시 주입하므로 덮어쓴 값은 유지되지 않습니다.
- `document.documentElement.style.cssText = ...`처럼 `<html>`의 `style` 속성 전체를 교체하면 주입된 변수도 지워집니다. 개별 속성만 변경하세요.

### 앱소스 버전에 따라 값의 기준이 다릅니다 {#css-app-source-version}

"겹칠 때만 값을 넣는" 방식은 **Android 앱소스 v2.0.2**, **iOS 앱소스 v2.0.1**부터 적용됩니다.

| 앱소스 버전                      | `--safe-area-*` 값                                                    |
| -------------------------------- | --------------------------------------------------------------------- |
| Android v2.0.2 / iOS v2.0.1 이상 | 웹 화면이 시스템 영역과 **실제로 겹치는 만큼**만 들어갑니다.          |
| 그 이전 버전                     | 웹 화면과 겹치는지와 관계없이 **기기의 시스템 영역 값**이 들어갑니다. |

이전 버전 앱에서는 배경을 "사용"하는 방향에도 값이 들어가 여백이 두 번 생길 수 있었습니다. 최신 앱소스로 다시 빌드하면 위의 문제 없이 같은 CSS를 그대로 사용할 수 있습니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **Android 앱 빌드** 또는 **iOS 앱 빌드** > **새 버전 만들기**
:::
