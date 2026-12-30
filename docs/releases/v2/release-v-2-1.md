---
sidebar_label: 'ver.2.1'
description: nachocode Client SDK와 앱소스(Android, iOS) ver.2.1의 릴리즈노트입니다. Apple·구글 로그인(Firebase), iOS 비밀번호 자동완성, 통신사 위젯 KT 지원이 추가되었습니다.
keywords:
  [
    릴리즈노트,
    SDK 릴리즈노트,
    앱소스 릴리즈노트,
    nachocode Client SDK,
    Android 앱소스,
    iOS 앱소스,
    App Source Release Note,
    Apple 로그인,
    애플 로그인,
    Firebase Apple 로그인,
    Firebase 로그인,
    Firebase 구글 로그인,
    비밀번호 자동완성,
    통신사 위젯,
    KT,
    Apple Sign In,
    ver.2.1,
    ver.2.1.0,
    v2.1.0,
  ]
image: /img/docs/releases/release_note_app_source.png
---

# Release: ver.2.1 (2026-12-23)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_app_source.png'/>

> 🔔 **최신화 일자:** 2026-12-30

**ver.2.1**은 nachocode **Version 2**의 두 번째 마이너 릴리즈입니다. **Apple 로그인 (Firebase)** 옵션이 추가되어 Android와 iOS 앱 모두에서 Firebase 인증 기반의 Apple 로그인을 사용할 수 있습니다. **SDK 2.1.0**부터는 이 기능을 `firebase.login()` 하나로 사용할 수 있으며, 구글 로그인도 같은 메서드로 제공합니다. 또한 iOS에 **비밀번호 자동완성**, Android·iOS 통신사 위젯에 **KT 사용량 표시**가 추가되었습니다.

| 플랫폼              | 최신 버전               | 배포 일자  |
| ------------------- | ----------------------- | ---------- |
| [SDK](#sdk)         | [2.1.0](#sdk-2-1-0)     | 2026-12-29 |
| [iOS](#ios)         | [2.1.0](#ios-2-1-0)     | 2026-12-23 |
| [Android](#android) | [2.1.0](#android-2-1-0) | 2026-12-23 |

---

## 한눈에 보기 {#highlights}

### 새로운 기능 {#highlights-new-features}

- **Apple 로그인 (Firebase)** : Firebase 인증을 사용하는 Apple 로그인 옵션이 새로 추가되었으며, **Android와 iOS 모두** 제공됩니다.
- **Firebase 로그인 SDK** : `firebase.login()`으로 Apple과 구글 로그인을 **Android·iOS에서 같은 코드로** 구현할 수 있습니다. _(SDK)_
- **비밀번호 자동완성** : 로그인 시 입력한 아이디와 비밀번호를 시스템의 비밀번호 저장 창으로 저장하고, 이후 자동완성으로 사용할 수 있습니다. **SDK를 통해 사용해야 합니다.** _(iOS)_
- **통신사 위젯 KT 지원** : 통신사 위젯에서 KT 회선의 음성, 영상·부가, SMS, 데이터 사용량을 표시합니다. _(Android·iOS)_

### 호환성 {#compatibility}

- **SDK 2.1.0**은 이전 버전의 앱소스에서도 동작합니다. 다만 새로 추가된 기능은 아래 버전의 앱소스로 빌드한 앱에서만 사용할 수 있습니다.
  - **Firebase 로그인** (`firebase.login()` 등) : Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상
  - **비밀번호 저장** (`authentication.savePassword()`) : iOS 앱소스 2.1.0 이상
- 기존 `apple`, `google` 네임스페이스는 그대로 사용할 수 있습니다.

---

## SDK {#sdk}

### 2.1.0 (26.12.29) — Firebase 로그인(Apple·구글), iOS 비밀번호 저장 추가 {#sdk-2-1-0}

> 🔔 **배포 일자:** 2026-12-29

#### 주요 변경 사항 {#sdk-2-1-0-summary}

- [**Firebase 로그인 추가**](#sdk-2-1-0-firebase-login) : `firebase.login()`으로 **Android와 iOS에서 같은 코드로** Apple·구글 로그인을 제공할 수 있습니다. _(Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상)_
- [**iOS 비밀번호 저장 추가**](#sdk-2-1-0-save-password) : `authentication.savePassword()`로 로그인한 계정을 iOS의 비밀번호 저장 창으로 저장할 수 있습니다. _(iOS 앱소스 2.1.0 이상)_

---

#### Firebase 로그인 추가 (`firebase` 네임스페이스) {#sdk-2-1-0-firebase-login}

그동안 iOS에서만 제공하던 **Apple 로그인을 Android에서도** 사용할 수 있습니다. Apple과 구글 로그인을 하나의 메서드로 호출하고, 서버에서는 제공자와 플랫폼에 관계없이 **Firebase ID 토큰** 하나만 검증하면 됩니다.

##### 추가된 메서드 (`firebase`) {#sdk-2-1-0-firebase-login-methods}

| 메서드                      | 설명                                                         |
| --------------------------- | ------------------------------------------------------------ |
| `login(provider, options?)` | Apple·구글 계정으로 Firebase에 로그인합니다.                 |
| `isLoggedIn(provider)`      | 해당 제공자로 로그인되어 있는지 확인합니다.                  |
| `getUserData(provider)`     | 로그인된 사용자 정보와 유효한 Firebase ID 토큰을 조회합니다. |
| `logout(provider)`          | 해당 제공자로 로그인한 세션을 로그아웃합니다.                |

- **`provider`** : 로그인 제공자입니다. `'google'` 또는 `'apple'`을 전달합니다.
- **`options.permissions`** : Apple에 요청할 정보(`'email'`, `'fullName'`)입니다. 생략하면 둘 다 요청합니다.

##### 새로운 타입 정의 {#sdk-2-1-0-firebase-login-types}

```typescript
export declare type FirebaseLoginProvider = 'google' | 'apple';

export declare type FirebaseLoginOptions = {
  permissions?: ('email' | 'fullName')[]; // apple에서만 사용
};

export declare type FirebaseLoginData = {
  provider: FirebaseLoginProvider;
  idToken: string; // Firebase ID 토큰
  user: FirebaseUser; // Firebase 사용자 정보 (uid, email, displayName 등)
  apple?: FirebaseAppleData; // Apple이 제공한 정보. apple일 때만
};

export declare type FirebaseLoginResult<T = undefined> =
  | { status: 'success'; statusCode: 200; message: string; data: T }
  | {
      status: 'error';
      statusCode: number;
      errorCode?: string;
      message: string;
      data?: undefined;
    };
```

| `statusCode` | 설명                                                                              |
| ------------ | --------------------------------------------------------------------------------- |
| `400`        | 요청을 보내지 못했습니다. (ex. 웹 환경, 지원하지 않는 앱소스 버전)                |
| `401`        | 해당 제공자로 로그인되어 있지 않습니다.                                           |
| `404`        | 해당 제공자의 로그인 기능 없이 빌드된 앱입니다.                                   |
| `499`        | 사용자가 로그인을 취소했습니다.                                                   |
| `500`        | 그 밖의 이유로 실패했습니다. `errorCode`와 `message`로 원인을 확인할 수 있습니다. |

##### 사용 예제 {#sdk-2-1-0-firebase-login-examples}

```javascript
const { status, statusCode, message, data } =
  await Nachocode.firebase.login('apple');

if (status === 'success') {
  // 서버에서 data.idToken을 검증한 뒤 로그인 처리하세요.
  await fetch('/api/login/firebase', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken: data.idToken }),
  });
} else if (statusCode !== 499) {
  // 499는 사용자가 취소한 경우이므로 오류로 처리하지 않습니다.
  console.error('로그인 실패:', message);
}
```

:::warning 연동 설정이 필요합니다
Firebase Console, Apple Developer, nachocode 대시보드 설정을 마친 뒤 **Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상**으로 새 버전의 앱을 빌드해야 합니다.
:::

➡️ [**Firebase 로그인 연동하기**](/docs/sdk/integrations/firebase/integrate#apple-login) · [**`login()` 문서 바로가기**](/docs/sdk/integrations/firebase/reference#login) · [**서버에서 ID 토큰 검증하기**](/docs/sdk/integrations/firebase/reference#verify-id-token)

---

#### iOS 비밀번호 저장 추가 (`authentication` 네임스페이스) {#sdk-2-1-0-save-password}

앱의 웹뷰에서는 로그인에 성공해도 비밀번호 저장 창이 자동으로 표시되지 않습니다. 이제 로그인 직후 `savePassword()`를 호출해 **iOS의 비밀번호 저장 창**을 표시할 수 있으며, 저장한 계정은 다음 로그인부터 **자동완성으로 제안**됩니다.

##### 추가된 메서드 (`authentication`) {#sdk-2-1-0-save-password-methods}

| 메서드                     | 설명                                                           |
| -------------------------- | -------------------------------------------------------------- |
| `savePassword(credential)` | 로그인한 계정을 iOS의 비밀번호 저장 창으로 저장합니다. _(iOS)_ |

##### 새로운 타입 정의 {#sdk-2-1-0-save-password-types}

```typescript
export declare type PasswordCredential = {
  username: string; // 계정 아이디
  password: string; // 계정 비밀번호
  domain?: string; // 저장할 도메인. 생략하면 현재 페이지의 도메인
};

export declare type SavePasswordResult = {
  status: 'success' | 'error';
  statusCode: number; // 성공 시 200
  errorCode?: string; // 실패 시 에러 코드
  message: string;
};
```

##### 사용 예제 {#sdk-2-1-0-save-password-examples}

```javascript
// 로그인에 성공한 직후, iOS 앱에서 한 번만 호출합니다.
if (Nachocode.env.isApp() && Nachocode.device.isIOS()) {
  await Nachocode.authentication.savePassword({ username, password });
}
```

:::warning 도메인 연결이 필요합니다
로그인 페이지의 도메인을 앱의 **Web Credentials 설정**과 웹 서버의 **`apple-app-site-association`** 파일에 모두 등록한 뒤 앱을 새로 빌드해야 합니다.
:::

➡️ [**iOS 비밀번호 자동완성 가이드**](/docs/guide/password-autofill/ios) · [**`savePassword()` 문서 바로가기**](/docs/sdk/namespaces/authentication#save-password)

---

#### 기타 개선 사항 {#sdk-2-1-0-etc}

- **TypeScript 정의**(`Nachocode.d.ts`) **업데이트** : Firebase 로그인과 비밀번호 저장 관련 타입이 추가되었습니다.

:::info
➡️ [`Nachocode.d.ts`](https://github.com/FlipperCorporation/nachocode-client-sdk-js/blob/main/releases/Nachocode.d.ts)에서 최신 정의를 확인하세요.
:::

---

## iOS {#ios}

### 2.1.0 (26.12.23) — Apple 로그인(Firebase), 비밀번호 자동완성 추가 {#ios-2-1-0}

> 🔔 **배포 일자:** 2026-12-23

#### 새로운 기능 {#ios-2-1-0-new-features}

- **Apple 로그인 (Firebase)** : Firebase 인증을 사용하는 Apple 로그인 옵션이 추가되었습니다. Apple 로그인(Firebase) 옵션을 사용하는 앱은 푸시 알림 설정이 필요합니다.
- **비밀번호 자동완성** : 로그인 시 입력한 아이디와 비밀번호를 시스템의 비밀번호 저장 창으로 저장하고, 이후 자동완성으로 사용할 수 있습니다. **SDK를 통해 사용해야 합니다.**
- **통신사 위젯 KT 지원** : 통신사 위젯에서 KT 회선의 음성, 영상·부가, SMS, 데이터 사용량을 표시합니다.

---

## Android {#android}

### 2.1.0 (26.12.23) — Apple 로그인(Firebase), 통신사 위젯 KT 지원 {#android-2-1-0}

> 🔔 **배포 일자:** 2026-12-23

#### 새로운 기능 {#android-2-1-0-new-features}

- **Apple 로그인 (Firebase)** : Firebase 인증을 사용하는 Apple 로그인 옵션이 추가되었습니다. Apple 로그인(Firebase) 옵션을 사용하는 앱은 푸시 알림 설정이 필요합니다.
- **통신사 위젯 KT 지원** : 통신사 위젯에서 KT 회선의 음성, 영상·부가, SMS, 데이터 사용량을 표시합니다.

---

## 업데이트 방법 {#how-to-update}

### SDK {#how-to-update-sdk}

nachocode JavaScript Client SDK **ver.2.1.0**을 사용하려면 아래의 스크립트를 업데이트하십시오.

```html
<script src="https://cdn.nachocode.io/nachocode/client-sdk/@2.1.0/client-sdk.min.js"></script>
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
