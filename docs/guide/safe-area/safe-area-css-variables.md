---
sidebar_position: 1
sidebar_label: CSS 변수로 처리하기
pagination_label: 안전 영역 CSS 변수로 처리하기
description: nachocode 앱이 웹페이지에 자동으로 주입하는 --safe-area-* CSS 변수의 값이 시스템 바 설정, Android 제스처 내비게이션, 가로 모드에 따라 어떻게 정해지는지 설명하고, CSS로 안전 영역을 적용하는 방법과 앱 버전·OS를 담은 --current-app-version, --current-device-os 변수를 안내합니다.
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
시스템 바 설정에 따라 웹 화면이 어디까지 그려지는지는 [**안전 영역 이해하기**](../safe-area.md#nachocode-system-bar)에서 설명합니다.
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

`--current-app-version`, `--current-device-os`의 사용법은 [앱 정보 CSS 변수](#app-info-variables)를 참고하세요.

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

설정별로 웹 화면이 그려지는 모습은 [**안전 영역 이해하기 - 시스템 바와 Safe Area**](../safe-area.md#nachocode-system-bar)의 그림을 참고하세요.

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

:::note 내부 브라우저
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

안전 영역 변수와 같은 시점에 **앱 버전**과 **기기 OS**를 담은 CSS 변수도 함께 주입됩니다.

- _since :_ <BadgeWithVersion type="Android" version="v2.0.2" link="/docs/releases/v2/release-v-2-0#android-2-0-2" /> <BadgeWithVersion type="iOS" version="v2.0.1" link="/docs/releases/v2/release-v-2-0#ios-2-0-1" />

| 변수                    | 값                                                                       |
| ----------------------- | ------------------------------------------------------------------------ |
| `--current-app-version` | 실제 설치된 앱의 버전. **따옴표가 포함된 문자열**입니다. (ex. `"1.0.0"`) |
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

// "1.0.0" 처럼 따옴표가 포함되어 있으므로 제거하여 사용합니다.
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
