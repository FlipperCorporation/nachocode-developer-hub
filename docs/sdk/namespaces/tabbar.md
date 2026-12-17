---
sidebar_label: 탭바 (tabbar)
description: nachocode SDK의 tabbar 네임스페이스를 통해 앱 내 탭바의 표시 여부를 동적으로 관리하거나, 특정 탭으로 이동하고, 탭에 배지와 말풍선을 표시하는 사용자 인터페이스를 효과적으로 제어할 수 있습니다.
keywords:
  [
    탭바,
    탭 바,
    네비게이션 바,
    웹뷰 탭바,
    네이티브 탭바,
    tabbar,
    tab bar,
    navigation bar,
    WebView tabbar,
    native tab bar,
    native navigation bar,
    탭바 배지,
    탭 뱃지,
    탭바 말풍선,
    tab badge,
    tab bubble,
  ]
image: /img/docs/thumbnails/SDK/tabbar.png
---

# 탭바 (`tabbar`)

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';
import { YouTubePlayer } from '@site/src/components/common/video/youtube-player';

<ThumbnailImage src='/img/docs/thumbnails/SDK/tabbar.png'/>

> 🚀 **추가된 버전 :** <BadgeWithVersion type="SDK" version="v1.0.3" link="/docs/releases/v1/sdk/release-v-1-0-3" /> <BadgeWithVersion type="Android" version="v1.0.0" link="/docs/releases/v1/app-source/android/release-v-1-0-0" /> <BadgeWithVersion type="iOS" version="v1.0.0" link="/docs/releases/v1/app-source/ios/release-v-1-0-0" />  
> 🔔 **최신화 일자:** 2026-12-17

## **개요** {#overview}

`tabbar` 네임스페이스는 **앱 내 탭바(Tab Bar)의 표시 여부와 특정 탭으로의 전환**, **탭 배지와 말풍선 표시** 등을 제어하는 기능을 제공합니다.

:::tip 활용 팁
**탭바를 숨기고 다시 표시하는 것은 사용자 경험 개선에 효과적입니다.**  
탭바를 필요할 때만 표시되도록 관리하여 좋은 사용자 경험을 제공해보세요.

### 추천 시나리오

- **상품 상세 페이지**: 콘텐츠에 집중할 수 있도록 탭바를 숨기고, 목록으로 돌아갈 때 다시 표시
- **결제/폼 작성 페이지**: 중요한 작업 중에는 탭바를 숨겨 실수로 다른 탭으로 이동하는 것을 방지
- **인트로/온보딩 화면**: 첫 실행 시 온보딩 중에는 탭바를 숨기고, 완료 후 표시
- **스크롤 기반 제어**: 스크롤 다운 시 탭바를 숨기고, 스크롤 업 시 다시 표시하여 화면 공간 확보
- **새 알림 표시**: 읽지 않은 알림·메시지 수를 해당 탭에 숫자 배지로 표시
- **신규 메뉴 강조**: 새로 추가된 메뉴나 이벤트 탭 위에 말풍선을 띄워 사용자의 관심 유도

:::

---

### 필수 선행 작업 {#prerequisite}

nachocode SDK로 **탭바 기능**을 사용하기 위해서는 nachocode 대시보드에서 **탭바가 먼저 등록된 후 빌드된 경우에만** 작동합니다.

<YouTubePlayer id='rAU6S2tm-gM' title='nachocode 탭바 소개 영상' caption='탭 구성부터 디자인·동작까지 대시보드에서 클릭으로 설정합니다. nachocode 탭바 소개 영상 (49초)' />

:::info 탭바 유저 가이드
➡️ [탭바 유저 가이드 보러가기](https://docs.nachocode.io/ko/articles/%ED%83%AD-%EB%B0%94-44189fd7)
:::

---

## **메서드 목록** {#method-list}

| 메서드                                           | 설명                                    | 추가된 버전                                                                                       |
| ------------------------------------------------ | --------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [`moveTo(index)`](#move-to)                      | 특정 인덱스의 탭으로 전환합니다.        | <BadgeWithVersion type="SDK" version="v1.0.3" link="/docs/releases/v1/sdk/release-v-1-0-3" />     |
| [`show()`](#show)                                | 탭바를 화면에 다시 표시합니다.          | <BadgeWithVersion type="SDK" version="v1.0.3" link="/docs/releases/v1/sdk/release-v-1-0-3" />     |
| [`hide()`](#hide)                                | 탭바를 화면에서 숨깁니다.               | <BadgeWithVersion type="SDK" version="v1.0.3" link="/docs/releases/v1/sdk/release-v-1-0-3" />     |
| [`setBadge(tabId, badge, option?)`](#set-badge)  | 탭에 배지를 표시하거나 제거합니다.      | <BadgeWithVersion type="SDK" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#sdk-2-0-0" /> |
| [`setBubble(tabId, text, option?)`](#set-bubble) | 탭 위에 말풍선을 표시하거나 제거합니다. | <BadgeWithVersion type="SDK" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#sdk-2-0-0" /> |

---

## **메서드 상세** {#method-details}

### **`moveTo(index)`** {#move-to}

- _since :_ <BadgeWithVersion type="SDK" version="v1.0.3" link="/docs/releases/v1/sdk/release-v-1-0-3" />

:::warning 주의
_[필수 선행 작업](#prerequisite)이 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#move-to-types}

```typescript
function moveTo(index: number): void;
```

#### 설명 {#move-to-summary}

지정한 `index`에 해당하는 탭으로 전환합니다.  
해당 탭에 등록된 주소로 페이지가 이동되며, 탭바의 활성 상태도 함께 변경됩니다.

#### 매개변수 {#move-to-parameters}

| 이름    | 타입     | 필수 여부 | 설명               |
| ------- | -------- | --------- | ------------------ |
| `index` | `number` | ✅        | 전환할 탭의 인덱스 |

#### 반환 값 {#move-to-returns}

해당 메서드는 반환 값을 가지지 않습니다.

#### 사용 예제 {#move-to-examples}

```javascript
// 첫 번째 탭(index 0)으로 전환
Nachocode.tabbar.moveTo(0);

// 두 번째 탭(index 1)으로 전환
Nachocode.tabbar.moveTo(1);
```

---

### **`show()`** {#show}

- _since :_ <BadgeWithVersion type="SDK" version="v1.0.3" link="/docs/releases/v1/sdk/release-v-1-0-3" />

:::warning 주의
_[필수 선행 작업](#prerequisite)이 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#show-types}

```typescript
function show(): void;
```

#### 설명 {#show-summary}

숨겨진 탭바를 다시 화면에 표시합니다.  
[`hide()`](#hide) 메서드로 숨긴 탭바를 다시 보이게 할 때 사용합니다.

#### 반환 값 {#show-returns}

해당 메서드는 반환 값을 가지지 않습니다.

#### 사용 예제 {#show-examples}

```javascript
// 숨겨진 탭바를 다시 표시합니다.
Nachocode.tabbar.show();
```

---

### **`hide()`** {#hide}

- _since :_ <BadgeWithVersion type="SDK" version="v1.0.3" link="/docs/releases/v1/sdk/release-v-1-0-3" />

:::warning 주의
_[필수 선행 작업](#prerequisite)이 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#hide-types}

```typescript
function hide(): void;
```

#### 설명 {#hide-summary}

화면에 표시된 탭바를 숨깁니다.  
탭바를 숨기면 콘텐츠 영역이 확장되어 사용자가 콘텐츠에 더 집중할 수 있습니다.

#### 반환 값 {#hide-returns}

해당 메서드는 반환 값을 가지지 않습니다.

#### 사용 예제 {#hide-examples}

```javascript
// 탭바를 화면에서 숨깁니다.
Nachocode.tabbar.hide();
```

---

### **`setBadge(tabId, badge, option?)`** {#set-badge}

- _since :_ <BadgeWithVersion type="SDK" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#sdk-2-0-0" /> <BadgeWithVersion type="Android" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#android-2-0-0" /> <BadgeWithVersion type="iOS" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#ios-2-0-0" />

:::warning 주의
_[필수 선행 작업](#prerequisite)이 완료되어야 사용할 수 있으며, **앱소스 2.0.0 이상**에서만 동작합니다._
:::

#### 타입 정의 {#set-badge-types}

```typescript
function setBadge(
  tabId: string | number,
  badge: number | 'dot' | null,
  option?: TabBadgeOption
): Promise<TabbarResult>;
```

```typescript
export declare type TabBadgeOption = {
  /**
   * 배지 색상 (#RRGGBB 또는 #RRGGBBAA). 생략하면 기본 색상
   */
  backgroundColor?: string;
  /**
   * 숫자 색상 (#RRGGBB 또는 #RRGGBBAA). 생략하면 기본 색상
   */
  textColor?: string;
};
```

`TabbarResult` 타입은 [결과 타입](#tabbar-result)을 참고하세요.

#### 설명 {#set-badge-summary}

지정한 탭에 **숫자 배지** 또는 **점 배지**를 표시하거나 제거합니다.
읽지 않은 알림 수, 장바구니 상품 수처럼 사용자가 확인해야 할 항목을 탭에 표시할 때 사용합니다.

#### 매개변수 {#set-badge-parameters}

| 이름     | 타입                      | 필수 여부 | 설명                                                  |
| -------- | ------------------------- | --------- | ----------------------------------------------------- |
| `tabId`  | `string \| number`        | ✅        | 탭 번호. 첫 번째 탭이 `1`입니다. (ex. `1` 또는 `'1'`) |
| `badge`  | `number \| 'dot' \| null` | ✅        | 표시할 배지. 아래 표를 참고하세요.                    |
| `option` | `TabBadgeOption`          | ❌        | 배지 색상 옵션                                        |

| `badge` 값      | 동작                                                    |
| --------------- | ------------------------------------------------------- |
| `0`보다 큰 숫자 | 숫자 배지를 표시합니다. 99를 넘으면 `99+`로 표시합니다. |
| `'dot'`         | 숫자 없는 점 배지를 표시합니다.                         |
| `0` 또는 `null` | 배지를 제거합니다.                                      |

#### 지원 플랫폼 {#set-badge-supported-platforms}

| 플랫폼                                                             | 지원 여부 | 비고               |
| ------------------------------------------------------------------ | --------- | ------------------ |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | 앱소스 2.0.0 이상  |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | 앱소스 2.0.0 이상  |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다. |

#### 반환 값 {#set-badge-returns}

`Promise<TabbarResult>`를 반환합니다.

- **성공 시**: `status`가 `'success'`, `statusCode`가 `200`입니다.
- **실패 시**: `status`가 `'error'`이며, `errorCode`와 `message`로 실패 원인을 확인할 수 있습니다. ([에러 코드](#tabbar-error-codes) 참고)

#### 사용 예제 {#set-badge-examples}

```javascript
// 첫 번째 탭에 숫자 배지 표시
await Nachocode.tabbar.setBadge(1, 5);

// 두 번째 탭에 빨간 점 배지 표시
await Nachocode.tabbar.setBadge(2, 'dot', { backgroundColor: '#FF3B30' });

// 배지 색상과 숫자 색상 지정
await Nachocode.tabbar.setBadge(3, 12, {
  backgroundColor: '#1E88E5',
  textColor: '#FFFFFF',
});

// 첫 번째 탭의 배지 제거
await Nachocode.tabbar.setBadge(1, 0);
```

```javascript
// 읽지 않은 알림 수를 알림 탭(세 번째 탭)에 표시
async function updateNotificationBadge(unreadCount) {
  const result = await Nachocode.tabbar.setBadge(3, unreadCount);

  if (result.status === 'error') {
    console.error('배지 표시 실패:', result.errorCode, result.message);
  }
}
```

---

### **`setBubble(tabId, text, option?)`** {#set-bubble}

- _since :_ <BadgeWithVersion type="SDK" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#sdk-2-0-0" /> <BadgeWithVersion type="Android" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#android-2-0-0" /> <BadgeWithVersion type="iOS" version="v2.0.0" link="/docs/releases/v2/release-v-2-0#ios-2-0-0" />

:::warning 주의
_[필수 선행 작업](#prerequisite)이 완료되어야 사용할 수 있으며, **앱소스 2.0.0 이상**에서만 동작합니다._
:::

#### 타입 정의 {#set-bubble-types}

```typescript
function setBubble(
  tabId: string | number,
  text: string,
  option?: TabBubbleOption
): Promise<TabbarResult>;
```

```typescript
export declare type TabBubbleOption = {
  /**
   * 문구 색상 (#RRGGBB 또는 #RRGGBBAA). 생략하면 기본 색상
   */
  textColor?: string;
  /**
   * 말풍선 색상 (#RRGGBB 또는 #RRGGBBAA). 생략하면 기본 색상
   */
  backgroundColor?: string;
  /**
   * 애니메이션 여부. 기본값 true
   */
  animated?: boolean;
  /**
   * 말풍선을 표시할 시간(초). 생략하거나 0이면 제거할 때까지 유지
   */
  duration?: number;
};
```

`TabbarResult` 타입은 [결과 타입](#tabbar-result)을 참고하세요.

#### 설명 {#set-bubble-summary}

지정한 탭 위에 **말풍선**을 표시하거나 제거합니다.
새로 추가된 메뉴, 진행 중인 이벤트처럼 사용자의 관심을 끌고 싶은 탭을 강조할 때 사용합니다.

#### 매개변수 {#set-bubble-parameters}

| 이름     | 타입               | 필수 여부 | 설명                                                  |
| -------- | ------------------ | --------- | ----------------------------------------------------- |
| `tabId`  | `string \| number` | ✅        | 탭 번호. 첫 번째 탭이 `1`입니다. (ex. `1` 또는 `'1'`) |
| `text`   | `string`           | ✅        | 말풍선 문구. 빈 문자열(`''`)이면 말풍선을 제거합니다. |
| `option` | `TabBubbleOption`  | ❌        | 말풍선 스타일과 표시 시간 옵션                        |

#### 지원 플랫폼 {#set-bubble-supported-platforms}

| 플랫폼                                                             | 지원 여부 | 비고               |
| ------------------------------------------------------------------ | --------- | ------------------ |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | 앱소스 2.0.0 이상  |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | 앱소스 2.0.0 이상  |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다. |

#### 반환 값 {#set-bubble-returns}

`Promise<TabbarResult>`를 반환합니다.

- **성공 시**: `status`가 `'success'`, `statusCode`가 `200`입니다.
- **실패 시**: `status`가 `'error'`이며, `errorCode`와 `message`로 실패 원인을 확인할 수 있습니다. ([에러 코드](#tabbar-error-codes) 참고)

#### 사용 예제 {#set-bubble-examples}

```javascript
// 두 번째 탭 위에 5초 동안 말풍선 표시
await Nachocode.tabbar.setBubble(2, '신규!', { duration: 5 });

// 색상을 지정하고, 제거할 때까지 유지
await Nachocode.tabbar.setBubble(4, '이벤트 진행 중', {
  textColor: '#FFFFFF',
  backgroundColor: '#FF6B00',
});

// 애니메이션 없이 표시
await Nachocode.tabbar.setBubble(2, '확인해 보세요', { animated: false });

// 두 번째 탭의 말풍선 제거
await Nachocode.tabbar.setBubble(2, '');
```

---

## **결과 타입** {#tabbar-result}

[`setBadge()`](#set-badge)와 [`setBubble()`](#set-bubble)은 아래 `TabbarResult`로 resolve됩니다.

```typescript
export declare type TabbarResult = {
  /**
   * 요청 성공 여부
   */
  status: 'success' | 'error';
  /**
   * 상태 코드. 성공 시 200
   */
  statusCode: number;
  /**
   * 에러 코드. 실패 시에만 포함
   */
  errorCode?: string;
  /**
   * 결과 메시지. 실패 시 실패 원인
   */
  message: string;
};
```

### 에러 코드 {#tabbar-error-codes}

| 에러 코드                          | 설명                                                     |
| ---------------------------------- | -------------------------------------------------------- |
| `ERR-NNA-TAB-01`, `ERR-NNI-TAB-01` | 탭바를 사용하지 않는 앱입니다.                           |
| `ERR-NS-ITB-*`                     | 요청을 보내지 못했습니다. (ex. 앱소스 버전이 2.0.0 미만) |

---

## **추가 정보** {#tabbar-additional-info}

- 탭바 기능을 사용하려면 **nachocode 대시보드에서 탭바 설정을 완료한 후 빌드**해야 합니다.
- `moveTo` 메서드의 `index` 값은 **대시보드에 등록된 탭의 순서**(0부터 시작)와 일치해야 합니다.
- 잘못된 `index` 값(음수, 존재하지 않는 인덱스)을 전달하면 동작이 무시됩니다.
- `hide()`와 `show()` 메서드는 탭바 자체의 표시/숨김만 제어하며, 탭 간 전환 기능에는 영향을 주지 않습니다.
- `setBadge()`, `setBubble()`의 `tabId`는 **1부터 시작**합니다. 0부터 시작하는 `moveTo()`의 `index`와 다르니 주의하세요. (ex. 첫 번째 탭: `moveTo(0)`, `setBadge(1, 5)`)
- `setBadge()`, `setBubble()`은 **앱소스 2.0.0 이상**에서 동작합니다. 하위 버전 앱소스에서는 `ERR-NS-ITB-*` 에러 코드와 함께 실패 결과로 resolve됩니다.

---
