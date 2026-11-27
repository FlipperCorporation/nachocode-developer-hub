---
sidebar_label: 'ver.1.11.4 (26.11.26)'
description: nachocode Client SDK ver.1.11.4의 릴리즈노트입니다.
keywords:
  [
    SDK 릴리즈노트,
    nachocode Client SDK,
    Client SDK 업데이트,
    SDK 변경 사항,
    SDK Release Note,
    ver.1.11.4,
    v1.11.4,
    안정성 개선,
    버그 수정,
    동시 호출,
  ]
image: /img/docs/releases/release_note_sdk_detail.png
---

# Release: ver.1.11.4 (2026-11-26)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_sdk_detail.png'/>

> 🔔 **배포 일자:** 2026-11-26

이번 업데이트 **v1.11.4**는 새로운 기능 없이 **SDK의 안정성과 신뢰성을 높이는 데 집중한 유지보수 릴리즈**입니다.

같은 메서드를 연속으로 호출할 때 결과가 누락되던 문제를 해결하고, 예외 상황에서 SDK가 오류를 던지지 않도록 방어 코드를 보강했으며, 여러 네임스페이스의 버그를 수정했습니다. 내부 코드도 정리하여 성능을 개선했습니다.

## 주요 변경 사항 (ver.1.11.4)

- [**동시 호출 안정성 강화**](#concurrent-calls) : 응답을 기다리는 중에 같은 메서드를 다시 호출해도 모든 호출이 각자의 결과를 받습니다.
- [**이전 콜백 재호출 문제 수정**](#stale-callbacks) : 콜백 없이 호출했을 때 이전 호출의 콜백이 다시 실행되던 문제를 수정했습니다.
- [**방어 코드 강화**](#defensive-code) : 지원하지 않는 환경이나 잘못된 인자에서도 오류를 던지지 않으며, 전달한 객체를 변경하지 않습니다.
- [**버그 수정 및 동작 개선**](#bug-fixes) : `init`, `browser`, `backkey`, `device`, `iap`, `push`, `user` 등의 동작을 바로잡았습니다.
- [**앱소스 버전별 참고 사항**](#app-source-notes) : 일부 개선은 최신 앱소스에서 적용되며, 하위 버전에서는 콘솔 경고로 안내합니다.

---

### 동시 호출 안정성 강화 {#concurrent-calls}

이전 버전에서는 네이티브 응답을 기다리는 동안 같은 메서드를 다시 호출하면, **먼저 호출한 쪽이 결과를 받지 못하는** 경우가 있었습니다.  
v1.11.4부터는 동시에 여러 번 호출하더라도 **모든 Promise가 resolve되고, 모든 콜백이 호출**됩니다.

#### 적용된 메서드

| 네임스페이스     | 메서드                                                                                                                                                                                                                                          |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Nachocode`      | `initAsync()`                                                                                                                                                                                                                                   |
| `app`            | `checkFirstLaunch()`                                                                                                                                                                                                                            |
| `authentication` | `canUseBiometrics()`                                                                                                                                                                                                                            |
| `clipboard`      | `getText()`                                                                                                                                                                                                                                     |
| `device`         | `getBatteryLevel()`, `getCurrentLanguage()`, `getNetworkStatus()`, `getSafeAreaInsets()`                                                                                                                                                        |
| `locale`         | `getAppCountryList()`, `getAppCountryCode()`, `setAppCountryCode()`                                                                                                                                                                             |
| `location`       | `getCurrentPosition()`                                                                                                                                                                                                                          |
| `preference`     | `getData()` _(같은 key로 호출한 경우)_                                                                                                                                                                                                          |
| `push`           | `getPushToken()`, `subscribePushTopic()`, `unsubscribePushTopic()`, `getSubscriptionList()`, `setMarketingAllowed()`, `getMarketingAllowed()`, `setNightAllowed()`, `getNightAllowed()`, `setMarketingPreference()`, `getMarketingPreference()` |
| `store`          | `getStoreCountryCode()`                                                                                                                                                                                                                         |
| `telecom`        | `setTelecomUserToken()`, `deleteTelecomUserToken()`, `checkTelecomUserToken()`                                                                                                                                                                  |
| `user`           | `setUserId()`, `getUserId()`, `deleteUserId()`, `withdrawUser()`                                                                                                                                                                                |
| `vibration`      | `getVibration()`, `getHaptics()`                                                                                                                                                                                                                |
| `appsflyer`      | `setCustomerUserId()`, `getCustomerUserId()`, `deleteCustomerUserId()`, `getAttributionData()`, `clearAttributionData()`, `getAttributionList()`, `clearAttributionList()`, `logEvent()`                                                        |
| `firebase`       | `logEvent()`, `setUserProperty()`, `deleteUserProperty()`                                                                                                                                                                                       |

:::info `subscribePushTopic()` / `unsubscribePushTopic()`
여러 토픽을 동시에 구독·해제하면 **각 호출이 자신이 요청한 토픽의 결과**를 받습니다.  
또한 네이티브 레이어에서 실패한 경우 `status`가 항상 `"error"`로 반환됩니다.
:::

#### 사용 예제 {#concurrent-calls-examples}

```javascript
// v1.11.4부터 동시에 호출해도 각 호출이 자신의 결과를 받습니다.
const [noticeResult, eventResult] = await Promise.all([
  Nachocode.push.subscribePushTopic('notice'),
  Nachocode.push.subscribePushTopic('event'),
]);

console.log('notice 구독:', noticeResult.status, noticeResult.statusCode);
console.log('event 구독:', eventResult.status, eventResult.statusCode);
```

---

### 이전 콜백 재호출 문제 수정 {#stale-callbacks}

콜백을 선택적으로 받는 메서드를 **콜백 없이 호출하면, 이전 호출에서 전달한 콜백이 다시 실행되던 문제**를 수정했습니다.  
이제 각 콜백은 자신을 전달한 호출의 결과로만 한 번 호출됩니다.

| 네임스페이스 | 메서드                            |
| ------------ | --------------------------------- |
| `clipboard`  | `setText()`                       |
| `permission` | `checkPermission()`               |
| `push`       | `sendLocalPush()`                 |
| `scanner`    | `openQRCodeScanner()`             |
| `share`      | `sendKakao()`                     |
| `kakao`      | `logout()`, `unlink()`, `share()` |

---

### 방어 코드 강화 {#defensive-code}

지원하지 않는 환경이나 예상하지 못한 인자에서도 **SDK가 예외를 던져 웹 페이지 동작을 멈추지 않도록** 방어 코드를 보강했습니다.

#### 예외를 던지지 않도록 개선

- **`clipboard.getText()`, `clipboard.setText()`** : Clipboard API를 사용할 수 없는 환경에서도 오류를 던지지 않습니다.
- **`location.getCurrentPosition()`** : Geolocation API를 사용할 수 없는 환경에서는 오류 결과(`status: "error"`)로 resolve됩니다.
- **`share.sendKakao()`, `kakao.share()`** : `data`에 `null`을 전달해도 오류를 던지지 않습니다.
- **`store.openStore()`** : `storeInfo`를 생략하거나 `iOSAppId`를 숫자로 전달해도 오류를 던지지 않습니다.
- **`backkey.addEvent()`** : `event`가 함수가 아니면 이벤트를 등록하지 않고 `void`를 반환합니다.

#### 전달한 객체를 변경하지 않음

아래 메서드는 더 이상 인자로 전달한 객체를 내부에서 수정하지 않습니다. 같은 객체를 재사용해도 안전합니다.

- `push.setMarketingPreference(data)`
- `share.sendKakao(type, data)`
- `kakao.share(type, data)`
- `store.openStore(storeInfo)`

#### 인자 검증 강화

- **`vibration.setHaptics(enable)`** : `setVibration()`과 동일하게 `enable` 매개변수의 타입을 검사합니다.
- **`push.sendLocalPush()`** : `scheduledTime`이 올바른 `Date` 값이 아니면 콘솔에 경고를 출력합니다.

---

### 버그 수정 및 동작 개선 {#bug-fixes}

#### 초기화 (`Nachocode.init`, `Nachocode.initAsync`)

- **웹 환경에서도 `init` 이벤트 리스너가 애플리케이션 정보 객체를 받습니다.**  
  이전에는 네이티브 앱 환경에서만 전달되었습니다.

#### `browser` 네임스페이스

- **`openLink()`** 의 URL 처리 개선
  - `localhost`, IP 주소 호스트를 지원합니다.
  - `tel:`, `mailto:`, `sms:` 링크를 지원합니다.
  - `http(s)`가 아닌 URL은 `option`과 관계없이 항상 `external`로 엽니다.
  - 네이티브 앱에서도 URL을 퍼센트 인코딩하며, 이미 인코딩된 URL을 **두 번 인코딩하지 않습니다.**

#### `backkey` 네임스페이스

- **`addEvent()`** : 자동 생성된 이벤트 ID가 서로 겹치던 문제를 수정했습니다.
- **`addEvent()`, `removeEvent()`** : 이벤트 ID를 문자열로 일관되게 처리합니다.

#### `device` 네임스페이스

- **`getType()`, `isAndroid()`, `isIOS()`** : 호출 시점에 디바이스 타입을 판별하므로 **SDK 초기화 전에도 사용할 수 있습니다.**
- iPad가 아닌 터치 디바이스가 `"iOS"`로 잘못 판별되던 문제를 수정했습니다.

#### `event` 네임스페이스

- **`off()`** 가 `on()`과 동일한 방식으로 이벤트 이름을 처리하여, `on()`으로 등록한 이벤트를 같은 이름으로 해제할 수 있습니다.

#### `iap` 네임스페이스

- **`purchase()`**
  - 네이티브 레이어에서 응답이 오지 않은 결제가 **이후 결제를 계속 막던 문제**를 수정했습니다.
  - 결제 데이터 없이 응답이 온 경우 실패 결과로 콜백을 호출합니다.

#### `permission` 네임스페이스

- **`checkPermission()`** : 콜백이 **자신이 요청한 권한 타입의 결과만** 받습니다. _(Android 앱소스 1.11.10, iOS 앱소스 1.11.6 이상)_

#### `push` 네임스페이스

- **`getPushToken()`** : 항상 `string`으로 resolve됩니다.
- **`getNightAllowed()`** : SDK 초기화 전이나 웹 환경에서 `null` 대신 기본값 `{ guest: null, user: null }`로 resolve됩니다.
- **`sendLocalPush()`** : 오류가 발생한 경우에도 콜백이 오류 결과와 숫자 형식의 `id`를 받습니다.

#### `user` 네임스페이스

- **`setUserId()`** : 네이티브 레이어에서 **성공한 경우에만** 사용자 ID를 저장합니다.  
  이전에는 네이티브 처리가 실패해도 사용자 ID가 저장되어 `getUserId()`가 실패한 값을 반환할 수 있었습니다.

#### `firebase` 네임스페이스

- **`setUserProperty()`** : 숫자 값을 전달하면 문자열로 변환하여 전송합니다.

:::warning 기존 코드 점검 권장

아래 변경은 반환 값의 형식이나 동작이 달라지므로, 기존 코드가 이전 동작에 의존하고 있다면 확인이 필요합니다.

- `push.getNightAllowed()`의 결과를 `null`과 비교하던 코드는 `result.guest`, `result.user`를 확인하도록 수정하세요.
- `backkey.addEvent()`가 자동 생성한 이벤트 ID를 숫자로 비교하던 코드(ex. `eventId === 1`)는 문자열로 비교하세요.
- `browser.openLink()`로 `http(s)`가 아닌 링크를 `internal` 옵션으로 열던 경우, 이제 `external`로 열립니다.

:::

```javascript
// v1.11.4: 초기화 전이나 웹 환경에서도 객체가 반환됩니다.
const nightAllowed = await Nachocode.push.getNightAllowed();

if (nightAllowed.user === null) {
  console.log('야간 푸시 수신 동의 여부를 아직 선택하지 않았습니다.');
}
```

---

### 앱소스 버전별 참고 사항 {#app-source-notes}

일부 개선 사항은 앱소스 버전에 따라 동작이 다릅니다. 하위 버전 앱소스에서는 SDK가 **콘솔 경고**로 안내합니다.

| 메서드                             | 내용                                                                                | 필요한 앱소스 버전                       |
| ---------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------- |
| `permission.checkPermission()`     | 콜백이 자신이 요청한 권한 타입의 결과만 받음                                        | Android **1.11.10**, iOS **1.11.6** 이상 |
| `kakao.logout()`, `kakao.unlink()` | 하위 버전 Android 앱소스에서는 `callback`이 호출되지 않으며, SDK가 이를 경고로 안내 | Android **1.11.10** 이상                 |
| `push.sendLocalPush()`             | 하위 버전 iOS 앱소스에서는 `scheduledTime`이 무시되며, SDK가 이를 경고로 안내       | iOS **1.11.6** 이상                      |

---

### 기타 개선 사항 {#etc-improvements}

- **내부 코드 정리 및 성능 개선**
  - 중복 로직을 정리하고 내부 구조를 개선하여 유지보수성과 성능을 높였습니다.
- **TypeScript 정의**(`Nachocode.d.ts`) **업데이트**
  - v.1.11.4 변경 사항을 반영하여 각 메서드의 `@lastupdated` 주석이 업데이트되었습니다.
  - 앱소스 버전에 따른 동작 차이와 동시 호출 시 동작이 주석에 명시되었습니다.

:::info
➡️ [`Nachocode.d.ts`](https://github.com/FlipperCorporation/nachocode-client-sdk-js/blob/main/releases/Nachocode.d.ts)에서 최신 정의를 확인하세요.
:::

---

### 업데이트 방법

nachocode JavaScript Client SDK **ver.1.11.4**를 사용하려면 아래의 스크립트를 업데이트하십시오.

#### SDK CDN 주소

```html
<script src="https://cdn.nachocode.io/nachocode/client-sdk/@1.11.4/client-sdk.min.js"></script>
```

---

:::tip 문의하기

nachocode는 지속적으로 사용자의 개발 경험
향상을 위해 최선을 다하겠습니다.  
추가적인 요청이나 문의사항은 언제든지
지원팀에게 [이메일](mailto:support@nachocode.io)을 보내주세요. 감사합니다.

:::
