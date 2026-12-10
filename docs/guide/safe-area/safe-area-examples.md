---
sidebar_position: 4
sidebar_label: 실전 예제
pagination_label: 안전 영역 실전 예제
description: nachocode 앱에서 --safe-area-* CSS 변수로 하단 고정 버튼, 풀스크린 비디오 플레이어, React 컴포넌트, 전체 레이아웃의 안전 영역을 처리하는 예제, 앱 버전·OS별로 CSS만으로 여백을 나누는 예제와, 적용 전 확인할 주의사항 및 기기에서 실제 값을 확인하는 방법을 안내합니다.
keywords:
  [
    Safe Area,
    안전 영역,
    Safe Area 예제,
    하단 고정 버튼,
    풀스크린,
    React Safe Area,
    useSafeArea,
    --current-app-version,
    --current-device-os,
    원격 디버깅,
    --safe-area-bottom,
  ]
image: /img/docs/thumbnails/GUIDE/safe-area.png
---

# 안전 영역 실전 예제

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/GUIDE/safe-area.png'/>

> 🔔 **최신화 일자:** 2026-12-11

## 실전 활용 예제 {#examples}

아래 예제는 모두 앱이 주입하는 [`--safe-area-*` CSS 변수](./safe-area-css-variables.md)를 사용합니다.  
시스템 바 배경을 "사용"하든 "미사용"하든 **같은 코드로 동작**합니다. (겹치지 않는 방향은 `0px`)

### 예제 1: 하단 고정 버튼 {#example-fixed-button}

화면 하단에 고정된 액션 버튼이 홈 인디케이터나 제스처 핸들에 가려지지 않도록 처리합니다.  
버튼 영역의 배경은 화면 끝까지 채우고, 버튼은 안전 영역 위에 놓이도록 `padding-bottom`에 안전 영역을 더합니다.

```css
.fixed-button-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  /* 기본 여백 + Safe Area 여백 */
  padding: 16px;
  padding-bottom: calc(
    16px + var(--safe-area-bottom, env(safe-area-inset-bottom, 0px))
  );
  background: #fff;
  border-top: 1px solid #eee;
}

.fixed-button-bar button {
  width: 100%;
  height: 48px;
  border-radius: 12px;
  background: #f96d32;
  color: #fff;
}

/* 고정 바에 가려지지 않도록 본문 아래에도 같은 만큼 여백 */
.page {
  padding-bottom: calc(
    80px + var(--safe-area-bottom, env(safe-area-inset-bottom, 0px))
  );
}
```

![하단 고정 버튼에 --safe-area-bottom 적용하기](/img/docs/safe-area/safe-area-fixed-button.svg)

---

### 예제 2: 풀스크린 비디오 플레이어 {#example-video}

풀스크린 비디오 플레이어를 구현할 때 컨트롤 버튼이 노치나 홈 인디케이터에 가려지지 않도록 처리합니다.  
가로 모드에서는 좌우에도 값이 들어오므로 좌우 여백도 함께 적용합니다.

```css
.video-container {
  position: fixed;
  inset: 0;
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

상단 헤더, 본문, 하단 메뉴로 구성된 화면 전체에 안전 영역을 적용합니다.  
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

      /* 헤더 - 상단·좌우 Safe Area 적용 */
      .header {
        padding-top: var(--safe-area-top, env(safe-area-inset-top, 0px));
        padding-left: var(--safe-area-left, env(safe-area-inset-left, 0px));
        padding-right: var(--safe-area-right, env(safe-area-inset-right, 0px));
        background: #f96d32;
        color: white;
      }

      .header h1 {
        padding: 12px 16px;
        font-size: 18px;
      }

      /* 메인 콘텐츠 - 좌우 Safe Area 적용 */
      .main-content {
        flex: 1;
        padding: 16px;
        padding-left: calc(
          16px + var(--safe-area-left, env(safe-area-inset-left, 0px))
        );
        padding-right: calc(
          16px + var(--safe-area-right, env(safe-area-inset-right, 0px))
        );
      }

      /* 하단 메뉴 - 하단·좌우 Safe Area 적용 */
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
        background: #f5f5f5;
        border-top: 1px solid #e8e8e8;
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
        <div>홈</div>
        <div>검색</div>
        <div>설정</div>
      </nav>
    </div>
  </body>
</html>
```

---

### 예제 5: 앱 버전·OS에 따라 안전 영역 다르게 적용 {#example-app-version-os}

[앱 정보 CSS 변수](./safe-area-css-variables.md#app-info-variables)(`--current-app-version`, `--current-device-os`)와 CSS 스타일 쿼리를 사용하면 **JavaScript 없이** 앱 버전·OS별로 여백을 나눌 수 있습니다.

**상황**

- iOS 앱은 `1.3.0` 버전부터 상단 배경을 "**미사용**"으로 바꾸어, 헤더 배경이 상태 바 뒤까지 이어지도록 디자인을 변경했습니다.
- Android 앱과 iOS `1.2.x` 이하 앱은 상단 배경 "**사용**"을 유지합니다. 아직 업데이트하지 않은 사용자도 같은 웹페이지를 엽니다.

```css
/* 기본: 상단 배경 "사용" (Android 전체, iOS 1.2.x 이하) → 앱이 상태 바를 비켜 줌 */
.header {
  position: sticky;
  top: 0;
  padding-top: 0;
  background: #fff;
  color: #191919;
}

/* iOS 1.3.0 이상: 상단 배경 "미사용" → 헤더 배경을 상태 바 뒤까지 잇고, 내용은 상태 바 아래로 */
@container style(--current-device-os: ios) and
  (style(--current-app-version: "1.3.0") or style(--current-app-version: "1.3.1")) {
  .header {
    padding-top: var(--safe-area-top, 0px);
    background: #f96d32;
    color: #fff;
  }
}
```

- 조건 안의 버전 목록은 **새 버전을 배포할 때마다 추가**합니다. 스타일 쿼리는 값이 정확히 같을 때만 일치합니다.
- 앱 정보 변수가 없는 이전 앱소스 빌드와, 스타일 쿼리를 지원하지 않는 환경(Android System WebView 111 미만, iOS 18 미만)에서는 **기본 스타일**이 적용됩니다.
- "1.3.0 이상"처럼 버전 범위로 나누거나 낮은 OS까지 정확히 구분해야 한다면 [JavaScript 대비 방법](./safe-area-css-variables.md#app-info-javascript)을 사용하세요.

:::tip 여백만 다르다면
모든 버전을 최신 앱소스로 빌드했고 **여백만 달라지는 경우**에는 조건 없이 `padding-top: var(--safe-area-top, 0px);`만 적용해도 됩니다. 상단 배경을 "사용"하는 앱에서는 값이 `0px`로 들어옵니다.
:::

---

## 주의사항 {#cautions}

적용하기 전에 아래 내용을 확인하세요.

| 확인할 것                                     | 내용                                                                                                                                                                                           |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **설정과 관계없이 변수를 적용해 두었나요?**   | 겹치지 않으면 `0px`이 들어오므로, 화면 가장자리에 붙는 요소(헤더, 하단 고정 버튼, 하단 메뉴)에는 항상 적용해 두세요. Android 제스처 내비게이션처럼 설정만으로 예상하기 어려운 겹침이 있습니다. |
| **여백을 두 번 더하지 않았나요?**             | SDK [`getSafeAreaInsets()`](./safe-area-sdk.md#sdk-vs-css) 값과 `--safe-area-*` 변수를 함께 더하지 마세요.                                                                                     |
| **`--safe-area-*` 변수를 덮어쓰지 않았나요?** | `<html>`의 변수를 직접 설정하거나 `style` 속성 전체를 교체하지 마세요. ➡️ [변수를 덮어쓰지 마세요](./safe-area-css-variables.md#css-do-not-overwrite)                                          |
| **Viewport 메타 태그가 있나요?**              | `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`가 없으면 값이 축소되거나 왜곡될 수 있습니다.                                                                        |
| **최신 앱소스로 빌드했나요?**                 | 겹치는 만큼만 값을 넣는 방식은 Android v2.0.2, iOS v2.0.1부터 적용됩니다. ➡️ [앱소스 버전별 차이](./safe-area-css-variables.md#css-app-source-version)                                         |
| **스타일 쿼리의 기본 스타일을 정했나요?**     | `@container style(...)` 조건에 맞지 않는 이전 앱소스 빌드·낮은 OS에서는 기본 스타일이 적용됩니다. 기본 스타일을 이전 앱 기준으로 작성하세요. ➡️ [예제 5](#example-app-version-os)              |
| **웹 브라우저에서도 열리는 페이지인가요?**    | 웹 브라우저에서는 변수가 주입되지 않으므로 `var()`의 두 번째 인자(대체 값)가 사용됩니다.                                                                                                       |

---

## 디바이스별 테스트 {#testing}

Safe Area는 디바이스마다 다를 수 있으므로, **다양한 디바이스와 설정에서 테스트**하는 것이 중요합니다.

### 테스트 권장 환경

- **iOS** : iPhone X 이상 (노치 있는 기기), iPhone 14 Pro 이상 (다이나믹 아일랜드), 가로 모드
- **Android** : 노치/펀치홀이 있는 기기, 3버튼 내비게이션과 제스처 내비게이션 각각, 폴더블 기기 (접은 상태·펼친 상태), 가로 모드

### 실제 값 확인하기 {#check-values}

원격 디버깅(Android: Chrome `chrome://inspect`, iOS: Safari 웹 속성)으로 앱의 웹 화면에 연결한 뒤, 콘솔에서 주입된 값을 직접 확인할 수 있습니다.

```javascript
const style = getComputedStyle(document.documentElement);
['top', 'right', 'bottom', 'left'].forEach(side => {
  console.log(side, style.getPropertyValue(`--safe-area-${side}`));
});
```

:::tip 샌드박스 앱으로 디버깅하기
[**샌드박스 앱**](../sandbox/sandbox-debugging.md)의 웹 인스펙터로 실기기에서 바로 값을 확인할 수 있습니다.
:::

---

:::tip 기술 지원
nachocode 팀은 여러분의 성공적인 프로젝트 구현을 위해 항상 도움을 준비하고 있습니다.  
Safe Area 처리와 관련된 기술적인 질문이나 피드백이 있다면 언제든지 [**support@nachocode.io**](mailto:support@nachocode.io)에 **이메일**을 보내주세요.
:::
