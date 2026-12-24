---
sidebar_label: 'ver.2.0'
description: nachocode Client SDK와 앱소스(Android, iOS) ver.2.0의 릴리즈노트입니다. SDK와 앱소스의 통신 방식, 요청·에러 처리 방식을 새로 정리하고 Android 앱소스를 Kotlin으로 전환했으며, 탭바 커스터마이징 기능이 추가되었습니다.
keywords:
  [
    릴리즈노트,
    SDK 릴리즈노트,
    앱소스 릴리즈노트,
    nachocode Client SDK,
    Android 앱소스,
    iOS 앱소스,
    App Source Release Note,
    Kotlin,
    통신 프로토콜,
    에러 코드,
    네이티브 탭바,
    탭바 배지,
    탭바 말풍선,
    ver.2.0,
    ver.2.0.0,
    v2.0.0,
    ver.2.0.1,
    v2.0.1,
    ver.2.0.2,
    v2.0.2,
    ver.2.0.3,
    ver.2.0.4,
    ver.2.0.5,
    ver.2.0.6,
  ]
image: /img/docs/releases/release_note_app_source.png
---

# Release: ver.2.0 (2026-12-02)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_app_source.png'/>

> 🔔 **최신화 일자:** 2026-12-24

**ver.2.0**은 nachocode **Version 2**의 첫 번째 릴리즈입니다.

Version 2는 SDK와 앱소스를 처음부터 다시 정리한 버전입니다. **Android 앱소스는 Kotlin으로 전면 재작성**되었고, **SDK와 앱소스가 주고받는 통신 방식**, **요청 처리 방식**, **에러 처리 방식**을 새로 설계했습니다. 그 위에 **다양한 형태로 꾸밀 수 있는 네이티브 탭바** 등 새로운 기능이 더해졌습니다.

| 플랫폼              | 최신 버전               | 배포 일자  |
| ------------------- | ----------------------- | ---------- |
| [SDK](#sdk)         | [2.0.0](#sdk-2-0-0)     | 2026-12-02 |
| [iOS](#ios)         | [2.0.1](#ios-2-0-1)     | 2026-12-10 |
| [Android](#android) | [2.0.6](#android-2-0-6) | 2026-12-21 |

---

## 한눈에 보기 {#highlights}

### 구조 개편 {#highlights-architecture}

- **Android 앱소스 Kotlin 전환** : Android 앱소스 전체를 Kotlin으로 다시 작성하여 안정성과 유지보수성을 높였습니다.
- **SDK ↔ 앱소스 통신 방식 개선** : 모든 요청에 고유 ID를 붙이고, 앱소스의 응답을 그 ID로 해당 요청에 돌려줍니다. 같은 메서드를 동시에 여러 번 호출해도 **각 호출이 자신의 결과를 받습니다.**
- **요청 처리 방식 개선** : 앱소스가 요청을 하나씩 구분하여 처리하므로, 응답이 섞이거나 다른 호출의 응답으로 덮어써지지 않습니다.
- **에러 처리 방식 개선** : 실패 결과에 `ERR-`로 시작하는 **에러 코드(`errorCode`)** 가 담기고, 성공·실패 결과가 타입 정의(`Nachocode.d.ts`)에 선언된 형태를 그대로 따릅니다.

### 새로운 기능 {#highlights-new-features}

- **탭바 커스터마이징** : 탭바가 네이티브 UI로 제공되며 시스템 탭바와 캡슐(플로팅) 탭바를 지원합니다. SDK로 탭에 **배지**와 **말풍선**을 표시할 수 있고, 하단 고정 요소가 있으면 **자동으로 숨겨지며**, **숨김 페이지를 지정**할 수 있습니다.
- **채널톡 연동** : 앱소스에 채널톡 연동이 추가되었습니다.

### 호환성 {#compatibility}

- **SDK 2.0.0**은 Version 1 앱소스에서도 동작합니다. 다만 **요청별 결과 전달**, **새 에러 코드**, **탭바 배지·말풍선**은 **앱소스 2.0.0 이상**에서 적용됩니다.
- 앱소스 2.0.0 이상에서는 **SDK 2.0.0 이상**을 함께 사용하는 것을 권장합니다. 메이저·마이너 버전이 같은 SDK와 앱소스(ex. SDK 2.0.x + 앱소스 2.0.x)를 짝지어 사용하세요.

---

## SDK {#sdk}

### 2.0.0 (26.12.02) — 통신 방식 개편, 탭바 배지·말풍선 추가 {#sdk-2-0-0}

> 🔔 **배포 일자:** 2026-12-02

#### 주요 변경 사항 {#sdk-2-0-0-summary}

- [**요청별 결과 전달**](#sdk-2-0-0-request-id) : 동시에 여러 번 호출해도 각 호출이 **자신이 보낸 요청의 결과**를 받습니다. _(앱소스 2.0.0 이상)_
- [**에러 처리 개선**](#sdk-2-0-0-errors) : 실패 결과에 에러 코드가 담기고, 성공 결과에는 에러 필드가 남지 않습니다.
- [**탭바 배지·말풍선 추가**](#sdk-2-0-0-tabbar) : `tabbar.setBadge()`, `tabbar.setBubble()` 메서드가 추가되었습니다. _(앱소스 2.0.0 이상)_
- [**버그 수정**](#sdk-2-0-0-bug-fixes) : 하위 버전 Android 앱소스에서 `kakao.share()` 콜백이 호출되지 않던 문제를 수정했습니다.

---

#### 요청별 결과 전달 {#sdk-2-0-0-request-id}

v1.11.4는 동시에 호출한 메서드가 **모두 결과를 받도록** 개선했지만, 앱소스의 응답을 **메서드 이름** 기준으로 전달했기 때문에 같은 메서드를 서로 다른 인자로 동시에 호출하면 어떤 응답이 어떤 호출의 것인지 정확히 구분할 수 없었습니다.

v2.0.0부터는 SDK가 **요청마다 고유 ID**를 붙여 보내고, 앱소스 2.0.0 이상은 응답에 같은 ID를 담아 돌려줍니다. SDK는 이 ID로 응답을 해당 호출에 전달하므로 **각 호출이 정확히 자신의 결과를 받습니다.**

##### 적용된 메서드 {#sdk-2-0-0-request-id-methods}

| 네임스페이스     | 메서드                                                                                                                                                                                                                                                                                               |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app`            | `checkFirstLaunch()`                                                                                                                                                                                                                                                                                 |
| `appsflyer`      | `setCustomerUserId()`, `getCustomerUserId()`, `deleteCustomerUserId()`, `getAttributionData()`, `clearAttributionData()`, `getAttributionList()`, `clearAttributionList()`, `logEvent()`                                                                                                             |
| `authentication` | `canUseBiometrics()`                                                                                                                                                                                                                                                                                 |
| `clipboard`      | `getText()`                                                                                                                                                                                                                                                                                          |
| `device`         | `getBatteryLevel()`, `getCurrentLanguage()`, `getNetworkStatus()`, `getSafeAreaInsets()`                                                                                                                                                                                                             |
| `firebase`       | `logEvent()`, `setUserProperty()`, `deleteUserProperty()`                                                                                                                                                                                                                                            |
| `locale`         | `getAppCountryList()`, `getAppCountryCode()`, `setAppCountryCode()`                                                                                                                                                                                                                                  |
| `location`       | `getCurrentPosition()`                                                                                                                                                                                                                                                                               |
| `permission`     | `checkPermission()`                                                                                                                                                                                                                                                                                  |
| `preference`     | `getData()`                                                                                                                                                                                                                                                                                          |
| `push`           | `getPushToken()`, `sendLocalPush()`, `subscribePushTopic()`, `unsubscribePushTopic()`, `getSubscriptionList()`, `getMarketingSubscriptionList()`, `setMarketingAllowed()`, `getMarketingAllowed()`, `setNightAllowed()`, `getNightAllowed()`, `setMarketingPreference()`, `getMarketingPreference()` |
| `store`          | `getStoreCountryCode()`                                                                                                                                                                                                                                                                              |
| `telecom`        | `setTelecomUserToken()`, `deleteTelecomUserToken()`, `checkTelecomUserToken()`                                                                                                                                                                                                                       |
| `user`           | `setUserId()`, `getUserId()`, `deleteUserId()`, `withdrawUser()`                                                                                                                                                                                                                                     |
| `vibration`      | `getHaptics()`, `getVibration()`                                                                                                                                                                                                                                                                     |

##### 사용 예제 {#sdk-2-0-0-request-id-examples}

```javascript
// 같은 메서드를 서로 다른 인자로 동시에 호출해도
// 각 호출이 자신이 보낸 이벤트의 결과를 받습니다.
const [viewResult, cartResult] = await Promise.all([
  Nachocode.firebase.logEvent('view_item', { item_id: 'SKU_12345' }),
  Nachocode.firebase.logEvent('add_to_cart', { item_id: 'SKU_12345' }),
]);

console.log('view_item:', viewResult.status);
console.log('add_to_cart:', cartResult.status);
```

:::info 앱소스 버전에 따른 동작
앱소스 2.0.0 미만에서는 v1.11.4와 같은 방식으로 결과를 전달합니다. 동시 호출이 모두 결과를 받지만, 같은 메서드를 서로 다른 인자로 호출한 경우 결과가 정확히 짝지어지지 않을 수 있습니다.
:::

---

#### 에러 처리 개선 {#sdk-2-0-0-errors}

앱소스 2.0.0 이상에서는 실패 결과에 **`ERR-`로 시작하는 에러 코드**가 담기고, 결과 객체가 타입 정의에 선언된 형태를 그대로 따릅니다.

##### 실패 결과에 에러 코드 추가

- **`google`, `kakao` 네임스페이스** : 실패 결과(`GoogleErrorResult`, `KakaoErrorResult`)에 `errorCode`가 추가되었습니다. _(ex. `ERR-NNA-EGA-01`)_
- **`authentication.canUseBiometrics()`, `authentication.useBiometrics()`** : 실패 시 전달되는 오류의 `code`에 에러 코드가 담깁니다.

##### 실패 결과의 형태 정리

- **`apple`, `facebook`, `naver` 네임스페이스** : `errorCode`는 **실패한 경우에만** 담깁니다. 성공 결과에는 `errorCode`가 없습니다.
- **`push.sendLocalPush()`** : 실패 결과의 `statusCode`가 에러 코드 그대로 유지됩니다.
- **`kakao.share()`, `share.sendKakao()`** : 실패 결과의 `statusCode`가 카카오 공유 상태 코드 그대로 유지됩니다.
- **`scanner.openQRCodeScanner()`** : 스캔에 성공하면 콜백이 `error` 없이 스캔 데이터만 받습니다. 실패 결과는 콜백에 **`error` 매개변수를 선언한 경우**에 전달됩니다. _(앱소스 2.0.0 이상)_

```javascript
// QR 코드 스캔 실패를 처리하려면 콜백에 error 매개변수를 선언하세요.
Nachocode.scanner.openQRCodeScanner({ openDirect: false }, (data, error) => {
  if (error) {
    console.error('스캔 실패:', error.code, error.message);
    return;
  }
  console.log('스캔 결과:', data);
});
```

:::warning 기존 코드 점검 권장

아래 변경은 실패 결과의 값이 달라지므로, 기존 코드가 이전 값에 의존하고 있다면 확인이 필요합니다.

- `apple`, `facebook`, `naver` 결과의 성공 여부를 `errorCode`로 판단하던 코드는 `status`로 판단하도록 수정하세요.
- `authentication`의 오류 `code`, `push.sendLocalPush()`·`kakao.share()`의 실패 `statusCode`를 특정 값과 비교하던 코드는 새 값을 기준으로 확인하세요.

:::

---

#### 탭바 배지·말풍선 추가 (`tabbar` 네임스페이스) {#sdk-2-0-0-tabbar}

탭에 **숫자·점 배지**와 **말풍선**을 표시할 수 있습니다. 새 알림 수를 보여주거나 새로운 메뉴를 강조할 때 활용할 수 있습니다.

##### 추가된 메서드 (`tabbar`) {#sdk-2-0-0-tabbar-methods}

| 메서드                            | 설명                                    |
| --------------------------------- | --------------------------------------- |
| `setBadge(tabId, badge, option?)` | 탭에 배지를 표시하거나 제거합니다.      |
| `setBubble(tabId, text, option?)` | 탭 위에 말풍선을 표시하거나 제거합니다. |

- **`tabId`** : 첫 번째 탭을 `1`로 하는 탭 번호입니다. 숫자(`1`)와 문자열(`'1'`) 모두 사용할 수 있습니다.
- **`badge`** : `0`보다 큰 숫자는 숫자 배지(99 초과 시 `99+`), `'dot'`은 숫자 없는 점 배지입니다. `0` 또는 `null`을 전달하면 배지를 제거합니다.
- **`text`** : 말풍선 문구입니다. 빈 문자열(`''`)을 전달하면 말풍선을 제거합니다.

##### 새로운 타입 정의 {#sdk-2-0-0-tabbar-types}

```typescript
export declare type TabBadgeOption = {
  backgroundColor?: string; // 배지 색상 (#RRGGBB 또는 #RRGGBBAA)
  textColor?: string; // 숫자 색상 (#RRGGBB 또는 #RRGGBBAA)
};

export declare type TabBubbleOption = {
  textColor?: string; // 문구 색상 (#RRGGBB 또는 #RRGGBBAA)
  backgroundColor?: string; // 말풍선 색상 (#RRGGBB 또는 #RRGGBBAA)
  animated?: boolean; // 애니메이션 여부 (기본값 true)
  duration?: number; // 표시 시간(초). 생략하거나 0이면 제거할 때까지 유지
};

export declare type TabbarResult = {
  status: 'success' | 'error';
  statusCode: number; // 성공 시 200
  errorCode?: string; // 실패 시 에러 코드
  message: string;
};
```

| 에러 코드                          | 설명                                              |
| ---------------------------------- | ------------------------------------------------- |
| `ERR-NNA-TAB-01`, `ERR-NNI-TAB-01` | 탭바를 사용하지 않는 앱입니다.                    |
| `ERR-NS-ITB-*`                     | 요청을 보내지 못했습니다. (ex. 앱소스 2.0.0 미만) |

##### 사용 예제 {#sdk-2-0-0-tabbar-examples}

```javascript
// 첫 번째 탭에 숫자 배지 표시
await Nachocode.tabbar.setBadge(1, 5);

// 두 번째 탭에 빨간 점 배지 표시
await Nachocode.tabbar.setBadge(2, 'dot', { backgroundColor: '#FF3B30' });

// 세 번째 탭 위에 5초 동안 말풍선 표시
await Nachocode.tabbar.setBubble(3, '신규!', { duration: 5 });

// 배지와 말풍선 제거
await Nachocode.tabbar.setBadge(1, 0);
await Nachocode.tabbar.setBubble(3, '');

// 실패 처리
const result = await Nachocode.tabbar.setBadge(1, 3);
if (result.status === 'error') {
  console.error(result.errorCode, result.message);
}
```

➡️ [**`setBadge()` 문서 바로가기**](/docs/sdk/namespaces/tabbar#set-badge) · [**`setBubble()` 문서 바로가기**](/docs/sdk/namespaces/tabbar#set-bubble)

---

#### 버그 수정 {#sdk-2-0-0-bug-fixes}

- **`kakao.share()`** : Android 앱소스 2.0.0 미만에서 콜백이 호출되지 않던 문제를 수정했습니다.

---

#### 기타 개선 사항 {#sdk-2-0-0-etc}

- **TypeScript 정의**(`Nachocode.d.ts`) **업데이트**
  - 메서드별 변경 이력을 `@updated`(이전 변경)와 `@lastupdated`(최근 변경)로 나누어 표기합니다.
  - v2.0.0 변경 사항과 앱소스 버전에 따른 동작 차이가 주석에 명시되었습니다.

:::info
➡️ [`Nachocode.d.ts`](https://github.com/FlipperCorporation/nachocode-client-sdk-js/blob/main/releases/Nachocode.d.ts)에서 최신 정의를 확인하세요.
:::

---

## iOS {#ios}

### 2.0.1 (26.12.10) — 세이프 에리어 변수 개선 {#ios-2-0-1}

> 🔔 **배포 일자:** 2026-12-10

#### 개선 및 수정 사항 {#ios-2-0-1-fixes}

- **세이프 에리어 변수** : `--safe-area-*` CSS 변수가 웹뷰가 시스템 영역과 실제로 겹치는 만큼만 전달됩니다.
- **화면 회전** : 화면 회전이 끝난 뒤 세이프 에리어 변수를 다시 계산합니다.
- **CSS 변수 추가** : 앱 버전을 담은 `--current-app-version`, 기기 OS를 담은 `--current-device-os` 변수가 추가되었습니다.

---

### 2.0.0 (26.11.30) — Version 2 구조 개편, 탭바 커스터마이징 {#ios-2-0-0}

> 🔔 **배포 일자:** 2026-11-30

#### 구조 개선 {#ios-2-0-0-architecture}

- **SDK 통신 방식 개선** : SDK 요청의 고유 ID를 응답에 담아 돌려주어, 동시에 들어온 요청도 각각 정확한 결과를 받습니다. _(SDK 2.0.0 이상)_
- **요청 처리 방식 개선** : 요청을 하나씩 구분하여 처리하므로 응답이 섞이거나 덮어써지지 않습니다.
- **에러 처리 방식 개선** : 실패 결과에 에러 코드를 담고, 결과를 SDK 타입 정의에 선언된 형태로 반환합니다.

#### 새로운 기능 {#ios-2-0-0-new-features}

- **네이티브 탭바** : 탭바가 웹이 아닌 네이티브 UI로 제공됩니다. 시스템 탭바와 캡슐(플로팅) 탭바를 지원하며, 탭 전환과 터치 시 햅틱 피드백이 개선되었습니다.
- **탭 배지·말풍선** : SDK의 [`tabbar.setBadge()`, `tabbar.setBubble()`](#sdk-2-0-0-tabbar)로 탭에 배지와 말풍선을 표시할 수 있습니다.
- **탭바 자동 숨김** : 화면 하단에 고정된 요소(고정 버튼, 바텀시트, 팝업, 모달 등)가 감지되면 탭바가 자동으로 숨겨집니다. shadow DOM, iframe, 반투명 배경막 안의 팝업도 감지합니다.
- **탭바 숨김 페이지 지정** : 지정한 페이지에서는 하단 고정 요소와 관계없이 탭바가 항상 숨겨지는 옵션이 추가되었습니다.
- **채널톡** : 채널톡 URL이 별도 페이지로 뜨도록 변경되었습니다.

#### 개선 및 수정 사항 {#ios-2-0-0-fixes}

- **푸시·딥링크 진입** : 푸시, 딥링크, 위젯으로 들어온 페이지에 하단 고정 요소가 있으면 뒤로 갈 곳이 없어도 탭바를 숨기는 옵션이 추가되었습니다.
- **뒤로가기** : 홈 탭이 아닌 탭의 메인 주소에서 뒤로가기를 하면 앱이 종료되는 대신 홈 탭으로 이동합니다.

---

## Android {#android}

### 2.0.6 (26.12.21) — 웹뷰 캐시 삭제 동작 개선 {#android-2-0-6}

> 🔔 **배포 일자:** 2026-12-21

#### 개선 및 수정 사항 {#android-2-0-6-fixes}

- **웹뷰 캐시 삭제** : 캐시를 삭제할 때 삭제 시점이 함께 기록되며, 앱을 처음 설치했을 때는 웹뷰의 캐시, 방문 기록, 폼 데이터, 쿠키, 웹 스토리지가 모두 삭제됩니다. Version 1 앱소스와 동일하게 동작합니다.

---

### 2.0.5 (26.12.16) — 카카오 공유 수정 {#android-2-0-5}

> 🔔 **배포 일자:** 2026-12-16

#### 개선 및 수정 사항 {#android-2-0-5-fixes}

- **카카오 공유** : `kakao.share()` 요청 시 공유 종류가 올바르게 인식되지 않아 공유가 실패하던 문제가 수정되었습니다.

---

### 2.0.4 (26.12.16) — 글꼴 크기 고정 {#android-2-0-4}

> 🔔 **배포 일자:** 2026-12-16

#### 개선 및 수정 사항 {#android-2-0-4-fixes}

- **글꼴 크기 고정** : 기기의 글꼴 크기 설정과 관계없이 웹뷰의 글자 크기가 고정됩니다. 앱 설정 화면, 인앱 브라우저 주소창, 무료(테스트) 앱 팝업·차단 화면의 글자 크기도 기기 글꼴 크기 설정에 영향을 받지 않습니다.

---

### 2.0.3 (26.12.15) — 탭바 선택 표시 개선 {#android-2-0-3}

> 🔔 **배포 일자:** 2026-12-15

#### 개선 및 수정 사항 {#android-2-0-3-fixes}

- **탭 선택 표시** : 탭을 누르면 웹 페이지 로딩을 기다리지 않고 선택 표시가 먼저 바뀝니다.

---

### 2.0.2 (26.12.10) — 제스처 내비게이션·세이프 에리어 개선 {#android-2-0-2}

> 🔔 **배포 일자:** 2026-12-10

#### 개선 및 수정 사항 {#android-2-0-2-fixes}

- **제스처 내비게이션** : 제스처 내비게이션 여부를 시스템 설정값으로 판단하여 핸들 영역을 세이프 에리어로 처리합니다. 폴더블 기기를 펼쳤을 때 제스처 내비게이션으로 잘못 인식되던 문제가 수정되었습니다.
- **세이프 에리어 변수** : `--safe-area-*` CSS 변수가 웹뷰가 시스템 영역과 실제로 겹치는 만큼만 전달됩니다.
- **CSS 변수 추가** : 앱 버전을 담은 `--current-app-version`, 기기 OS를 담은 `--current-device-os` 변수가 추가되었습니다.

---

### 2.0.1 (26.12.09) — 상태바 영역 표시 개선 {#android-2-0-1}

> 🔔 **배포 일자:** 2026-12-09

#### 개선 및 수정 사항 {#android-2-0-1-fixes}

- **상태바 영역** : 상태바 배경을 사용하지 않는 설정일 때 웹뷰가 상태바 뒤까지 표시되도록 개선되었습니다.

---

### 2.0.0 (26.11.30) — Kotlin 전면 재작성, 탭바 커스터마이징 {#android-2-0-0}

> 🔔 **배포 일자:** 2026-11-30

#### 구조 개선 {#android-2-0-0-architecture}

- **Kotlin 전환** : 앱소스 전체를 Kotlin으로 다시 작성하여 안정성과 유지보수성을 높였습니다.
- **SDK 통신 방식 개선** : SDK 요청의 고유 ID를 응답에 담아 돌려주어, 동시에 들어온 요청도 각각 정확한 결과를 받습니다. _(SDK 2.0.0 이상)_
- **요청 처리 방식 개선** : 요청을 하나씩 구분하여 처리하므로 응답이 섞이거나 덮어써지지 않습니다.
- **에러 처리 방식 개선** : 실패 결과에 에러 코드를 담고, 결과를 SDK 타입 정의에 선언된 형태로 반환합니다.

#### 새로운 기능 {#android-2-0-0-new-features}

- **네이티브 탭바** : 탭바가 웹이 아닌 네이티브 UI로 제공됩니다. 시스템 탭바와 캡슐(플로팅) 탭바를 지원하며, 탭 전환과 터치 시 햅틱 피드백이 개선되었습니다.
- **탭 배지·말풍선** : SDK의 [`tabbar.setBadge()`, `tabbar.setBubble()`](#sdk-2-0-0-tabbar)로 탭에 배지와 말풍선을 표시할 수 있습니다.
- **탭바 자동 숨김** : 화면 하단에 고정된 요소(고정 버튼, 바텀시트, 팝업, 모달 등)가 감지되면 탭바가 자동으로 숨겨집니다. shadow DOM, iframe, 반투명 배경막 안의 팝업도 감지합니다.
- **탭바 숨김 페이지 지정** : 지정한 페이지에서는 하단 고정 요소와 관계없이 탭바가 항상 숨겨지는 옵션이 추가되었습니다.
- **채널톡** : 채널톡 URL이 별도 페이지로 뜨도록 변경되었습니다.

#### 개선 및 수정 사항 {#android-2-0-0-fixes}

- **푸시·딥링크 진입** : 푸시, 딥링크, 위젯으로 들어온 페이지에 하단 고정 요소가 있으면 뒤로 갈 곳이 없어도 탭바를 숨기는 옵션이 추가되었습니다.
- **뒤로가기** : 홈 탭이 아닌 탭의 메인 주소에서 뒤로가기를 하면 앱이 종료되는 대신 홈 탭으로 이동합니다.

---

## 업데이트 방법 {#how-to-update}

### SDK {#how-to-update-sdk}

nachocode JavaScript Client SDK **ver.2.0.0**을 사용하려면 아래의 스크립트를 업데이트하십시오.

```html
<script src="https://cdn.nachocode.io/nachocode/client-sdk/@2.0.0/client-sdk.min.js"></script>
```

### 앱소스 {#how-to-update-app-source}

앱소스의 변경 사항을 앱에 반영하려면 아래 경로에서 신규 버전의 앱을 다시 빌드하여 적용 가능합니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **Android 앱 빌드** 또는 **iOS 앱 빌드** > **새 버전 만들기**
:::

---

:::tip 문의하기

nachocode는 지속적으로 사용자의 개발 경험
향상을 위해 최선을 다하겠습니다.  
추가적인 요청이나 문의사항은 언제든지
지원팀에게 [이메일](mailto:support@nachocode.io)을 보내주세요. 감사합니다.

:::
