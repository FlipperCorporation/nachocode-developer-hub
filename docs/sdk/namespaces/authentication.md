---
sidebar_label: 인증 (authentication)
description: nachocode SDK의 `authentication` 네임스페이스는 생체 인증(Biometrics)과 iOS 비밀번호 저장을 지원하여 앱 내에서 사용자 인증을 안전하고 간편하게 처리할 수 있도록 합니다.
keywords:
  [
    생체 인증,
    바이오 인증,
    안드로이드 지문 인증,
    Android Biometrics,
    Facial Authentication,
    iOS Face ID,
    iOS Touch ID,
    Apple Face ID,
    Apple Touch ID,
    biometric,
    biometrics authentication,
    biometrics login,
    비밀번호 저장,
    비밀번호 자동완성,
    iOS 비밀번호 저장,
    암호 자동 완성,
    savePassword,
    Password AutoFill,
    webcredentials,
  ]
image: /img/docs/thumbnails/SDK/authentication.png
---

# 인증 (`authentication`)

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/SDK/authentication.png'/>

> 🚀 **추가된 버전 :** <BadgeWithVersion type="SDK" version="v1.3.0" link="/docs/releases/v1/sdk/release-v-1-3-0" /> <BadgeWithVersion type="Android" version="v1.3.0" link="/docs/releases/v1/app-source/android/release-v-1-3-0" /> <BadgeWithVersion type="iOS" version="v1.3.0" link="/docs/releases/v1/app-source/ios/release-v-1-3-0" />  
> 🔔 **최신화 일자:** 2026-12-30

## **개요** {#overview}

`authentication` 네임스페이스는 앱 내 **사용자 인증**과 관련된 기능을 제공합니다.

이 네임스페이스를 활용하여 **생체 인증(Biometrics) 기능을 사용할 수 있는지 확인**하거나, **생체 인증을 직접 수행**할 수 있습니다.  
또한 iOS 앱에서 로그인한 계정을 **시스템의 비밀번호 저장 창으로 저장**하여, 다음 로그인부터 자동완성으로 입력하게 할 수 있습니다.

---

### **필수 선행 작업** {#prerequisite}

#### 생체 인증 {#prerequisite-biometrics}

Android에서는 별도의 선행 작업 없이 **생체 인증 기능**을 사용할 수 있습니다.

iOS에서 nachocode SDK로 **생체 인증 기능**을 사용하기 위해서는 아래 사항이 먼저 완료되어야 합니다.

- **[nachocode 대시보드](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)의 [ 앱 설정 > 연동 > Apple ]에서 [ 생체인증(FaceID) 사용 ] 토글을 활성화하여 앱 설정 완료**

![nachocode_developer_apple_biometrics](/img/docs/authentication/nachocode_developer_apple_biometrics.png)

#### 비밀번호 저장 (iOS) {#prerequisite-save-password}

iOS에서 [`savePassword()`](#save-password)를 사용하려면 **웹사이트 도메인과 앱을 연결**해야 합니다. 아래 두 가지를 모두 설정한 뒤 앱을 새로 빌드하세요.

- 로그인 페이지 도메인의 `apple-app-site-association` 파일에 **`webcredentials`** 추가
- [nachocode 대시보드](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)의 **[ 앱 구성 > 개발자 설정 > iOS 네이티브 설정 > Web Credentials 설정 ]** 에 도메인 추가

:::info 단계별 설정 방법
➡️ [iOS 비밀번호 자동완성 가이드](/docs/guide/password-autofill/ios)
:::

Android에서는 `savePassword()`를 호출하지 않지만, 저장된 비밀번호를 자동완성하려면 웹 서버에 `assetlinks.json`을 배포해야 합니다. ([Android 비밀번호 자동완성 가이드](/docs/guide/password-autofill/android))

---

## **타입 정의** {#types}

### **`AuthenticationResult`** {#authentication-result}

인증 결과를 나타내는 타입입니다.

| 필드                 | 타입                                | 설명                                                |
| -------------------- | ----------------------------------- | --------------------------------------------------- |
| `authenticated`      | `boolean`                           | 인증 성공 여부 (`true`: 인증됨, `false`: 인증 실패) |
| `error` _(optional)_ | `{ code: string, message: string }` | 인증 실패 시 발생한 오류 코드 및 메시지             |

---

### **`PasswordCredential`** {#password-credential}

저장할 계정 정보를 나타내는 타입입니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type PasswordCredential = {
  username: string;
  password: string;
  domain?: string;
};
```

| 필드                  | 타입     | 설명                                                                                                                                                     |
| --------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `username`            | `string` | 계정 아이디                                                                                                                                              |
| `password`            | `string` | 계정 비밀번호                                                                                                                                            |
| `domain` _(optional)_ | `string` | 비밀번호를 저장할 도메인. 프로토콜과 경로 없이 입력합니다. (ex. `www.example.com`) <br/>생략하면 현재 페이지의 도메인(`location.hostname`)을 사용합니다. |

---

### **`SavePasswordResult`** {#save-password-result}

비밀번호 저장 요청의 결과를 나타내는 타입입니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type SavePasswordResult = {
  status: 'success' | 'error';
  statusCode: number;
  errorCode?: string;
  message: string;
};
```

| 필드                     | 타입                   | 설명                                                                        |
| ------------------------ | ---------------------- | --------------------------------------------------------------------------- |
| `status`                 | `'success' \| 'error'` | 시스템이 요청을 받았는지 여부. 사용자가 실제로 저장했는지는 알 수 없습니다. |
| `statusCode`             | `number`               | 상태 코드 (성공 시 200)                                                     |
| `errorCode` _(optional)_ | `string`               | 실패 시 에러 코드. [에러 코드](#save-password-error-codes) 참고             |
| `message`                | `string`               | 결과 메시지. 실패 시 실패 원인                                              |

---

## **메서드 목록** {#method-list}

| 메서드                                              | 설명                                                         | 추가된 버전                                                                                       |
| --------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| [`canUseBiometrics(callback)`](#can-use-biometrics) | 디바이스에서 생체 인증 기능을 사용할 수 있는지 확인합니다.   | <BadgeWithVersion type="SDK" version="v1.3.0" link="/docs/releases/v1/sdk/release-v-1-3-0" />     |
| [`useBiometrics(callback)`](#use-biometrics)        | 생체 인증 기능을 호출합니다.                                 | <BadgeWithVersion type="SDK" version="v1.3.0" link="/docs/releases/v1/sdk/release-v-1-3-0" />     |
| [`savePassword(credential)`](#save-password)        | 로그인한 계정을 iOS 비밀번호 저장 창으로 저장합니다. _(iOS)_ | <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> |

---

## **메서드 상세** {#method-details}

### **`canUseBiometrics(callback)`** {#can-use-biometrics}

- _since :_ <BadgeWithVersion type="SDK" version="v1.3.0" link="/docs/releases/v1/sdk/release-v-1-3-0" />

:::warning
_iOS는 [필수 선행 작업](#prerequisite)이 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#can-use-biometrics-types}

```typescript
function canUseBiometrics(
  callback: (available: boolean, error?: SDKError) => void
): void;
```

#### 설명 {#can-use-biometrics-summary}

현재 디바이스에서 **생체 인증(Biometrics) 기능을 사용할 수 있는지 여부**를 반환합니다.  
일부 디바이스에서는 생체 인증 기능이 제공되지 않을 수 있으며, **사용자가 설정에서 해당 기능을 비활성화했을 경우에도 사용이 제한**될 수 있습니다.

#### 매개변수 {#can-use-biometrics-parameters}

| 이름       | 타입                                                                      | 필수 여부 | 설명                                                            |
| ---------- | ------------------------------------------------------------------------- | --------- | --------------------------------------------------------------- |
| `callback` | `(available: boolean, error?: { code: string, message: string }) => void` | ✅        | `true`(사용 가능) 또는 `false`(사용 불가)를 전달 받는 콜백 함수 |

#### 반환 값 {#can-use-biometrics-returns}

해당 메서드는 반환 값을 가지지 않으며, 결과는 `callback`을 통해 비동기적으로 제공됩니다.

#### 사용 예제 {#can-use-biometrics-examples}

```javascript
// ex. 디바이스의 생체 인증 사용 가능 여부를 확인합니다.
Nachocode.authentication.canUseBiometrics((available, error) => {
  // 디바이스의 생체 인증 사용 가능 여부가 매개 변수 available에 전달 됩니다.
  if (available) {
    console.log('생체 인증 사용 가능');
  } else {
    // 사용이 불가할 경우, 사유가 error.message에 담겨 전달됩니다.
    console.log(`생체 인증 사용 불가: ${error?.message || '알 수 없는 오류'}`);
  }
});
```

---

### **`useBiometrics(callback)`** {#use-biometrics}

- _since :_ <BadgeWithVersion type="SDK" version="v1.3.0" link="/docs/releases/v1/sdk/release-v-1-3-0" />

:::warning
_iOS는 [필수 선행 작업](#prerequisite)이 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#use-biometrics-types}

```typescript
function useBiometrics(callback: (result: AuthenticationResult) => void): void;
```

#### 설명 {#use-biometrics-summary}

디바이스의 **생체 인증(Biometrics) 기능을 실행**합니다.  
사용자가 인증을 성공하면 `authenticated: true` 값을 반환하며, **인증이 실패하거나 중단될 경우 `error` 객체를 포함하여 실패 원인을 제공합니다.**

#### 매개변수 {#use-biometrics-parameters}

| 이름       | 타입                                     | 필수 여부 | 설명                            |
| ---------- | ---------------------------------------- | --------- | ------------------------------- |
| `callback` | `(result: AuthenticationResult) => void` | ✅        | 인증 결과를 전달 받는 콜백 함수 |

#### 반환 값 {#use-biometrics-returns}

해당 메서드는 반환 값을 가지지 않으며, 결과는 `callback`을 통해 비동기적으로 제공됩니다.

#### 사용 예제 {#use-biometrics-examples}

```javascript
// 네이티브 생체 인증 기능을 호출 합니다.
Nachocode.authentication.useBiometrics(result => {
  const message =
    `인증 여부 : ${result.authenticated ? '인증됨' : '인증안됨'}\n` +
    `상태 코드 : ${result.error?.code ?? '없음'}\n` +
    `에러 메시지 : ${result.error?.message ?? '없음'}`;

  alert(message);
});
```

---

### **`savePassword(credential)`** {#save-password}

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="iOS" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#ios-2-1-0" />

![iOS-Only](https://img.shields.io/badge/iOS_only-gray?logo=apple)

:::warning 주의
_[비밀번호 저장 선행 작업](#prerequisite-save-password)이 완료되어야 사용할 수 있으며, **iOS 앱소스 2.1.0 이상**에서만 동작합니다._
:::

#### 타입 정의 {#save-password-types}

```typescript
function savePassword(
  credential: PasswordCredential
): Promise<SavePasswordResult>;
```

#### 설명 {#save-password-summary}

사용자가 로그인에 사용한 아이디와 비밀번호를 **iOS 시스템의 비밀번호 저장 창**으로 저장하도록 요청합니다.  
저장된 계정은 다음 로그인부터 키보드 위에 자동완성으로 제안됩니다.

- **로그인에 성공한 직후 한 번만** 호출하세요. 로그인 결과를 확인하기 전에 호출하면 잘못된 비밀번호가 저장될 수 있습니다.
- 같은 도메인과 아이디로 저장된 비밀번호가 있으면 새 비밀번호로 업데이트합니다. 비밀번호를 변경한 직후에도 활용할 수 있습니다.

#### 지원 플랫폼 {#save-password-supported-platforms}

| 플랫폼                                                             | 지원 여부 | 비고                                                                                           |
| ------------------------------------------------------------------ | --------- | ---------------------------------------------------------------------------------------------- |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ❌        | 호출할 필요가 없습니다. 기기의 자동완성 서비스(Google, 삼성 패스 등)가 직접 저장을 제안합니다. |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | 앱소스 2.1.0 이상                                                                              |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다. 브라우저가 직접 저장을 제안합니다.                                          |

#### 매개변수 {#save-password-parameters}

| 이름         | 타입                                         | 필수 여부 | 설명             |
| ------------ | -------------------------------------------- | --------- | ---------------- |
| `credential` | [`PasswordCredential`](#password-credential) | ✅        | 저장할 계정 정보 |

#### 반환 값 {#save-password-returns}

[`Promise<SavePasswordResult>`](#save-password-result)를 반환합니다.

- **성공 시** : `status`가 `'success'`, `statusCode`가 `200`입니다.  
  **시스템이 저장 요청을 받았다는 뜻**이며, 사용자가 저장 창에서 저장했는지는 알 수 없습니다.
- **실패 시** : `status`가 `'error'`이며, `errorCode`와 `message`로 실패 원인을 확인할 수 있습니다.

#### 사용 예제 {#save-password-examples}

```javascript
async function login(username, password) {
  const response = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    alert('아이디 또는 비밀번호를 확인해 주세요.');
    return;
  }

  // 로그인에 성공한 직후, iOS 앱에서만 호출합니다.
  if (Nachocode.env.isApp() && Nachocode.device.isIOS()) {
    // 저장 창은 iOS가 표시하므로 결과를 기다리지 않고 다음 화면으로 이동합니다.
    Nachocode.authentication.savePassword({ username, password });
  }

  location.href = '/';
}
```

:::warning 비밀번호는 로그에 남기지 마세요
`credential`이나 입력값을 `console.log` 또는 분석 도구로 기록하지 않도록 주의하세요.
:::

#### 에러 코드 {#save-password-error-codes}

| 에러 코드        | `statusCode` | 설명                                                                                                                                   |
| ---------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `ERR-NS-IPW-01`  | `400`        | SDK가 초기화되지 않았습니다.                                                                                                           |
| `ERR-NS-IPW-02`  | `400`        | 웹 환경에서 호출했습니다.                                                                                                              |
| `ERR-NS-IPW-03`  | `400`        | 앱소스 버전이 2.1.0 미만입니다.                                                                                                        |
| `ERR-NS-IPW-04`  | `400`        | Android에서 호출했습니다.                                                                                                              |
| `ERR-NS-IPW-05`  | `400`        | `username`이 비어 있거나 문자열이 아닙니다.                                                                                            |
| `ERR-NS-IPW-06`  | `400`        | `password`가 비어 있거나 문자열이 아닙니다.                                                                                            |
| `ERR-NS-IPW-07`  | `400`        | `domain`이 올바르지 않습니다. 프로토콜과 경로를 제외하고 입력하세요.                                                                   |
| `ERR-NNI-PWD-01` | `500`        | 시스템이 요청을 거부했습니다. [도메인 연결](/docs/guide/password-autofill/ios#troubleshooting)을 확인하세요. _(iOS 앱소스 2.1.1 이상)_ |

---
