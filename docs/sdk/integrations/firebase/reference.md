---
sidebar_label: 레퍼런스
pagination_label: 레퍼런스 (Reference)
description: nachocode SDK의 `firebase` 네임스페이스로 Firebase Analytics 이벤트 로깅과 사용자 속성 관리, Android·iOS 공통 Apple·Google 로그인(Firebase 로그인)을 쉽게 구현할 수 있습니다.
keywords:
  [
    Firebase Analytics,
    파이어베이스 애널리틱스,
    Firebase 연동,
    웹뷰 Firebase 연동,
    Firebase 이벤트,
    Firebase 사용자 속성,
    firebase analytics,
    firebase integration,
    firebase event logging,
    firebase user properties,
    Firebase 로그인,
    파이어베이스 로그인,
    Firebase 애플 로그인,
    안드로이드 애플 로그인,
    Android 애플 로그인,
    Firebase 구글 로그인,
    Firebase ID 토큰,
    firebase login,
    firebase authentication,
    firebase apple login,
    firebase google login,
    firebase id token,
  ]
image: /img/docs/thumbnails/SDK/firebase.png
---

# 파이어베이스 (`firebase`) - 레퍼런스

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/SDK/firebase.png'/>

> 🚀 **추가된 버전 :** <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" /> <BadgeWithVersion type="Android" version="v1.11.0" link="/docs/releases/v1/app-source/android/release-v-1-11-0" /> <BadgeWithVersion type="iOS" version="v1.11.0" link="/docs/releases/v1/app-source/ios/release-v-1-11-0" />  
> 🔔 **최신화 일자:** 2026-12-29

:::warning 연동을 마치셨나요?
SDK 메서드를 사용하기 위해선 필수 선행 작업으로 [**연동하기**](./integrate)를 마쳐야합니다.
:::

## **개요** {#overview}

`firebase` 네임스페이스는 **Firebase Analytics**와 **Firebase 로그인** 기능을 제공합니다.

- **Firebase Analytics** : 앱 내 이벤트를 로깅하고 사용자 속성을 관리하여 **사용자 행동 추적, 맞춤 이벤트 로깅, 사용자 세그먼트 관리**와 같은 분석 기능을 수행할 수 있습니다.
- **Firebase 로그인** : **Apple과 Google 로그인**을 하나의 메서드로 제공합니다. **Android와 iOS에서 같은 코드**로 동작하며, 서버에서는 제공자와 플랫폼에 관계없이 **Firebase ID 토큰** 하나만 검증하면 됩니다.

:::tip 어떤 로그인 메서드를 사용해야 하나요?

| 상황                                                     | 권장하는 메서드                                                         |
| -------------------------------------------------------- | ----------------------------------------------------------------------- |
| **Android 앱에서도** Apple 로그인을 제공하려는 경우      | [`firebase.login('apple')`](#login)                                     |
| Apple·Google 로그인을 같은 방식으로 처리하려는 경우      | [`firebase.login()`](#login)                                            |
| iOS 앱에서만, Firebase 없이 Apple 로그인을 제공하는 경우 | [`apple.login()`](../apple/reference)                                   |
| 이미 `google` 네임스페이스로 Google 로그인을 구현한 경우 | [`google.login()`](../google/reference#login)을 그대로 사용해도 됩니다. |

:::

:::tip **활용 팁**

- **사용자 행동 분석**: 주요 이벤트를 로깅하여 사용자가 앱을 어떻게 사용하는지 파악
- **전환율 추적**: 구매, 가입 등 중요한 전환 이벤트를 로깅하여 마케팅 효과 측정
- **사용자 세그멘테이션**: 사용자 속성을 설정하여 특정 그룹별 분석 및 타겟팅
- **A/B 테스트**: 사용자 속성과 이벤트를 활용한 실험 및 최적화

:::

:::info 자동 호출되는 앱 이벤트

Firebase 연동이 완료되고 Analytics가 활성화되었을 경우 nachocode 앱에서는 아래 이벤트를 자동으로 로깅합니다.

| 이벤트명               | 발생 시점                                                | 매개변수                                                                                        |
| ---------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `nachoapp_first_open`  | 앱을 여는 시점에, 첫 실행이었을 경우 전송                | 없음                                                                                            |
| `nachoapp_open`        | 앱을 여는 시점에, 첫 실행이 아닐 경우 전송               | 없음                                                                                            |
| `nachoapp_screen_view` | 메인 뷰의 페이지 전환마다 전송                           | `url` : Full URL 경로                                                                           |
| `screen_view`          | 메인 뷰의 페이지 전환마다 Firebase 기본 화면 이벤트 전송 | `screen_name` : `"nachocode_android"` \|  `"nachocode_ios"` <br/> `screen_class`: Full URL 경로 |

:::

---

## **타입 정의** {#types}

### **`FirebaseResult`** {#firebase-result}

**Firebase Analytics** 요청의 결과 상태를 나타내는 타입입니다.

- _since :_ <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" />

```typescript
export declare type FirebaseResult = {
  /**
   * 성공 또는 오류 상태
   */
  status: 'success' | 'error';
  /**
   * Firebase 기능 결과 상태 코드. 성공 시 200.
   */
  statusCode: number;
  /**
   * 네이티브 레이어로부터의 결과 메시지
   */
  message?: string;
};
```

| 필드         | 타입                   | 설명                     |
| ------------ | ---------------------- | ------------------------ |
| `status`     | `'error' \| 'success'` | 요청 성공 또는 실패 상태 |
| `statusCode` | `number`               | 상태 코드 (성공 시 200)  |
| `message`    | `string` _(optional)_  | 결과 메시지              |

---

### **`FirebaseLoginProvider`** {#firebase-login-provider}

로그인 제공자를 나타내는 타입입니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type FirebaseLoginProvider = 'google' | 'apple';
```

---

### **`FirebaseLoginOptions`** {#firebase-login-options}

[`login()`](#login)에 전달하는 옵션입니다. **`apple`에서만 사용**됩니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type FirebaseLoginOptions = {
  /**
   * Apple에 요청할 정보. 생략하면 ['email', 'fullName']
   */
  permissions?: ('email' | 'fullName')[];
};
```

---

### **`FirebaseLoginResult`** {#firebase-login-result}

**Firebase 로그인** 메서드의 결과를 나타내는 타입입니다. `status`로 성공 여부를 확인하면 `data`의 타입이 결정됩니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type FirebaseLoginSuccessResult<T = undefined> = {
  status: 'success';
  statusCode: 200;
  message: string;
  /**
   * 결과 데이터. `logout()`에서는 `undefined`
   */
  data: T;
};
```

```typescript
export declare type FirebaseLoginErrorResult = {
  status: 'error';
  statusCode: number;
  /**
   * 에러 코드
   */
  errorCode?: string;
  /**
   * 실패 원인
   */
  message: string;
};
```

```typescript
export declare type FirebaseLoginResult<T = undefined> =
  FirebaseLoginSuccessResult<T> | FirebaseLoginErrorResult;
```

| 필드         | 타입                   | 설명                                                                    |
| ------------ | ---------------------- | ----------------------------------------------------------------------- |
| `status`     | `'success' \| 'error'` | 요청 성공 또는 실패 상태                                                |
| `statusCode` | `number`               | 상태 코드 (성공 시 200). [상태 코드](#firebase-login-status-codes) 참고 |
| `message`    | `string`               | 결과 메시지. 실패 시 실패 원인                                          |
| `errorCode`  | `string` _(optional)_  | 실패 시 에러 코드. [에러 코드](#firebase-login-error-codes) 참고        |
| `data`       | `T`                    | 성공 시 결과 데이터                                                     |

---

### **`FirebaseLoginData`** {#firebase-login-data}

[`login()`](#login)과 [`getUserData()`](#get-user-data)가 성공했을 때 `data`에 담기는 타입입니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type FirebaseLoginData = {
  provider: FirebaseLoginProvider;
  idToken: string;
  user: FirebaseUser;
  apple?: FirebaseAppleData;
};
```

| 필드                 | 타입                                        | 설명                                                                             |
| -------------------- | ------------------------------------------- | -------------------------------------------------------------------------------- |
| `provider`           | `'google' \| 'apple'`                       | 로그인 제공자                                                                    |
| `idToken`            | `string`                                    | **Firebase ID 토큰**. 서버에서 [검증](#verify-id-token)하여 사용자를 확인합니다. |
| `user`               | [`FirebaseUser`](#firebase-user)            | Firebase 사용자 정보                                                             |
| `apple` _(optional)_ | [`FirebaseAppleData`](#firebase-apple-data) | Apple이 제공한 정보. `provider`가 `apple`일 때만 있습니다.                       |

---

### **`FirebaseUser`** {#firebase-user}

Firebase 사용자를 나타내는 타입입니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type FirebaseUser = {
  uid: string;
  email?: string;
  displayName?: string;
  photoURL?: string;
  phoneNumber?: string;
  isEmailVerified?: boolean;
};
```

| 필드              | 타입                   | 설명                                                                                |
| ----------------- | ---------------------- | ----------------------------------------------------------------------------------- |
| `uid`             | `string`               | **Firebase 사용자 고유 ID**. Apple이나 Google이 발급한 ID가 아닙니다.               |
| `email`           | `string` _(optional)_  | 이메일 주소. Apple은 비공개 릴레이 주소(`@privaterelay.appleid.com`)일 수 있습니다. |
| `displayName`     | `string` _(optional)_  | 사용자 이름. Apple은 첫 로그인에서만 이름을 제공합니다.                             |
| `photoURL`        | `string` _(optional)_  | 프로필 사진 URL                                                                     |
| `phoneNumber`     | `string` _(optional)_  | 전화번호                                                                            |
| `isEmailVerified` | `boolean` _(optional)_ | 이메일 인증 여부                                                                    |

---

### **`FirebaseAppleData`** {#firebase-apple-data}

Apple이 제공한 정보를 나타내는 타입입니다.

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" />

```typescript
export declare type FirebaseAppleData = {
  identifier: string;
  token?: string;
  authorizationCode?: string;
  name?: {
    givenName?: string;
    familyName?: string;
  };
};
```

| 필드                | 제공되는 경우          | 설명                                                                                            |
| ------------------- | ---------------------- | ----------------------------------------------------------------------------------------------- |
| `identifier`        | 항상                   | Apple 사용자 고유 식별자. [`apple.login()`](../apple/reference)의 `identifier`와 같은 값입니다. |
| `token`             | `login()`              | Apple이 발급한 ID 토큰. Firebase ID 토큰(`idToken`)과 다릅니다.                                 |
| `authorizationCode` | iOS의 `login()`        | Apple 인가 코드                                                                                 |
| `name`              | iOS의 **첫** `login()` | 사용자 이름                                                                                     |

---

## **메서드 목록** {#method-list}

| 메서드                                                               | 설명                                  | 추가된 버전                                                                                       |
| -------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [`logEvent(eventName, parameters)`](#log-event)                      | Firebase Analytics 이벤트 로깅        | <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" />   |
| [`setUserProperty(propertyName, propertyValue)`](#set-user-property) | Firebase 사용자 속성 설정             | <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" />   |
| [`deleteUserProperty(propertyName)`](#delete-user-property)          | Firebase 사용자 속성 삭제             | <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" />   |
| [`login(provider, options?)`](#login)                                | Apple·Google 계정으로 Firebase 로그인 | <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> |
| [`isLoggedIn(provider)`](#is-logged-in)                              | 해당 제공자로 로그인되어 있는지 확인  | <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> |
| [`getUserData(provider)`](#get-user-data)                            | 로그인된 사용자 정보와 ID 토큰 조회   | <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> |
| [`logout(provider)`](#logout)                                        | 해당 제공자의 로그인 세션 로그아웃    | <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> |

---

## **메서드 상세** {#method-details}

### **`logEvent(eventName, parameters)`** {#log-event}

- _since :_ <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" />

:::warning 주의
_[연동하기](./integrate#prerequisite)가 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#log-event-types}

```typescript
function logEvent(
  eventName: string,
  parameters?: Record<string, string | number>
): Promise<FirebaseResult>;
```

#### 설명 {#log-event-summary}

Firebase Analytics에 **커스텀 이벤트를 로깅**합니다.
이벤트 이름과 함께 매개변수를 선택적으로 전달하여 이벤트에 대한 추가 정보를 기록할 수 있습니다.

#### 지원 플랫폼 {#log-event-supported-platforms}

`logEvent` 메서드는 **Android 및 iOS** 네이티브 앱 환경에 대응하며, Web에서는 동작하지 않습니다.

| 플랫폼                                                             | 지원 여부 | 비고                           |
| ------------------------------------------------------------------ | --------- | ------------------------------ |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | Firebase Analytics 이벤트 로깅 |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | Firebase Analytics 이벤트 로깅 |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다.             |

#### 매개변수 {#log-event-parameters}

| 이름         | 타입                               | 필수 여부 | 설명                                    |
| ------------ | ---------------------------------- | --------- | --------------------------------------- |
| `eventName`  | `string`                           | ✅        | Firebase Analytics에 로깅할 이벤트 이름 |
| `parameters` | `Record<string, string \| number>` | ❌        | 이벤트와 함께 로깅할 매개변수 객체      |

#### 반환 값 {#log-event-returns}

`Promise<FirebaseResult>`를 반환합니다.

- **성공 시**: `status: 'success'`, `statusCode: 200`
- **실패 시**: `status: 'error'`와 함께 오류 메시지 반환

#### 사용 예제 {#log-event-examples}

##### **기본 이벤트 로깅**

```javascript
// 매개변수 없이 이벤트 로깅
const result = await Nachocode.firebase.logEvent('event_name');

if (result.status === 'success') {
  console.log('이벤트가 성공적으로 로깅되었습니다.');
} else {
  console.error('이벤트 로깅 실패:', result.message);
}
```

##### **매개변수와 함께 이벤트 로깅**

```javascript
const result = await Nachocode.firebase.logEvent('event_name', {
  parameter1: 'value1',
  parameter2: 'value2',
  parameter3: 'value3',
});

if (result.status === 'success') {
  console.log('이벤트가 성공적으로 로깅되었습니다.');
}
```

:::tip Firebase 권장 이벤트
Firebase는 많은 [**권장 이벤트 이름**](https://firebase.google.com/docs/analytics/ios/events?platform=android&hl=ko)을 제공합니다.  
가능한 경우 권장 이벤트 이름을 사용하면 Firebase 콘솔에서 더 나은 자동 분석 리포트를 받을 수 있습니다.

ex. `login`, `sign_up`, `purchase`, `add_to_cart`, `screen_view` 등
:::

---

### **`setUserProperty(propertyName, propertyValue)`** {#set-user-property}

- _since :_ <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" />

:::warning 주의
_[연동하기](./integrate#prerequisite)가 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#set-user-property-types}

```typescript
function setUserProperty(
  propertyName: string,
  propertyValue: string
): Promise<FirebaseResult>;
```

#### 설명 {#set-user-property-summary}

Firebase Analytics에 **사용자 속성(User Property)을 설정**합니다.  
사용자 속성을 통해 사용자를 세분화하고 특정 그룹별로 분석할 수 있습니다.

:::warning 사용자 속성 제한사항

- 사용자 속성 이름은 최대 24자까지 가능합니다.
- 사용자 속성 값은 최대 36자까지 가능합니다.
- 프로젝트당 최대 25개의 사용자 속성을 설정할 수 있습니다.
- 일부 속성 이름은 Firebase에서 예약되어 있습니다.

자세한 내용은 [**Firebase 공식 문서**](https://firebase.google.com/docs/analytics/ios/user-properties?hl=ko)를 참고하세요.

:::

#### 지원 플랫폼 {#set-user-property-supported-platforms}

`setUserProperty` 메서드는 **Android 및 iOS** 네이티브 앱 환경에 대응하며, Web에서는 동작하지 않습니다.

| 플랫폼                                                             | 지원 여부 | 비고                      |
| ------------------------------------------------------------------ | --------- | ------------------------- |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | Firebase 사용자 속성 설정 |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | Firebase 사용자 속성 설정 |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다.        |

#### 매개변수 {#set-user-property-parameters}

| 이름            | 타입     | 필수 여부 | 설명                               |
| --------------- | -------- | --------- | ---------------------------------- |
| `propertyName`  | `string` | ✅        | Firebase에 설정할 사용자 속성 이름 |
| `propertyValue` | `string` | ✅        | Firebase에 설정할 사용자 속성 값   |

#### 반환 값 {#set-user-property-returns}

`Promise<FirebaseResult>`를 반환합니다.

- **성공 시**: `status: 'success'`, `statusCode: 200`
- **실패 시**: `status: 'error'`와 함께 오류 메시지 포함

#### 사용 예제 {#set-user-property-examples}

##### **사용자 선호 언어 설정**

```javascript
const result = await Nachocode.firebase.setUserProperty(
  'preferred_language',
  'ko'
);

if (result.status === 'success') {
  console.log('사용자 속성이 설정되었습니다.');
} else {
  console.error('사용자 속성 설정 실패:', result.message);
}
```

---

### **`deleteUserProperty(propertyName)`** {#delete-user-property}

- _since :_ <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" />

:::warning 주의
_[연동하기](./integrate#prerequisite)가 완료되어야 사용할 수 있습니다._
:::

#### 타입 정의 {#delete-user-property-types}

```typescript
function deleteUserProperty(propertyName: string): Promise<FirebaseResult>;
```

#### 설명 {#delete-user-property-summary}

Firebase Analytics에 설정된 **사용자 속성을 삭제**합니다.  
더 이상 필요하지 않은 사용자 속성을 제거할 때 사용합니다.

#### 지원 플랫폼 {#delete-user-property-supported-platforms}

`deleteUserProperty` 메서드는 **Android 및 iOS** 네이티브 앱 환경에 대응하며, Web에서는 동작하지 않습니다.

| 플랫폼                                                             | 지원 여부 | 비고                      |
| ------------------------------------------------------------------ | --------- | ------------------------- |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | Firebase 사용자 속성 삭제 |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | Firebase 사용자 속성 삭제 |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다.        |

#### 매개변수 {#delete-user-property-parameters}

| 이름           | 타입     | 필수 여부 | 설명                                 |
| -------------- | -------- | --------- | ------------------------------------ |
| `propertyName` | `string` | ✅        | Firebase에서 삭제할 사용자 속성 이름 |

#### 반환 값 {#delete-user-property-returns}

`Promise<FirebaseResult>`를 반환합니다.

- **성공 시**: `status: 'success'`, `statusCode: 200`
- **실패 시**: `status: 'error'`와 함께 오류 메시지 반환

#### 사용 예제 {#delete-user-property-examples}

##### **사용자 속성 삭제**

```javascript
const result =
  await Nachocode.firebase.deleteUserProperty('preferred_language');

if (result.status === 'success') {
  console.log('사용자 속성이 삭제되었습니다.');
} else {
  console.error('사용자 속성 삭제 실패:', result.message);
}
```

---

### **`login(provider, options?)`** {#login}

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="Android" version="v2.1.2" link="/docs/releases/v2/release-v-2-1#android" /> <BadgeWithVersion type="iOS" version="v2.1.1" link="/docs/releases/v2/release-v-2-1#ios" />

:::warning 주의
_[연동하기](./integrate)에서 사용할 제공자의 연동이 완료되어야 사용할 수 있으며, **Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상**에서만 동작합니다._
:::

#### 타입 정의 {#login-types}

```typescript
function login(
  provider: FirebaseLoginProvider,
  options?: FirebaseLoginOptions
): Promise<FirebaseLoginResult<FirebaseLoginData>>;
```

#### 설명 {#login-summary}

제공자의 로그인 화면을 열어 **Firebase에 로그인**합니다.  
로그인에 성공하면 Firebase 사용자 정보와 함께 서버에서 검증할 수 있는 **Firebase ID 토큰**을 반환합니다.

- **Apple** : iOS에서는 시스템 로그인 창이, Android에서는 Apple 웹 로그인 화면이 열립니다.
- **Google** : 기기의 Google 계정 선택 화면이 열립니다.

#### 지원 플랫폼 {#login-supported-platforms}

`login` 메서드는 **Android 및 iOS** 네이티브 앱 환경에 대응하며, Web에서는 동작하지 않습니다.

| 플랫폼                                                             | 지원 여부 | 비고               |
| ------------------------------------------------------------------ | --------- | ------------------ |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | 앱소스 2.1.2 이상  |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | 앱소스 2.1.1 이상  |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다. |

#### 매개변수 {#login-parameters}

| 이름       | 타입                                                | 필수 여부 | 설명                                           |
| ---------- | --------------------------------------------------- | --------- | ---------------------------------------------- |
| `provider` | [`FirebaseLoginProvider`](#firebase-login-provider) | ✅        | 로그인 제공자 (`'google'` 또는 `'apple'`)      |
| `options`  | [`FirebaseLoginOptions`](#firebase-login-options)   | ❌        | Apple에 요청할 정보. `apple`에서만 사용됩니다. |

#### 반환 값 {#login-returns}

[`Promise<FirebaseLoginResult<FirebaseLoginData>>`](#firebase-login-result)를 반환합니다.

- **성공 시** : `status`가 `'success'`이며, `data`에 [`FirebaseLoginData`](#firebase-login-data)가 담깁니다.
- **사용자가 취소한 경우** : `status`가 `'error'`, `statusCode`가 `499`입니다.  
  오류가 아니므로 안내 없이 로그인 화면을 유지하는 것을 권장합니다.
- **실패 시** : `status`가 `'error'`이며, `errorCode`와 `message`로 원인을 확인할 수 있습니다. ([에러 코드](#firebase-login-error-codes) 참고)

#### 사용 예제 {#login-examples}

##### **로그인 후 서버에서 사용자 확인**

```javascript
async function loginWithFirebase(provider) {
  const { status, statusCode, errorCode, message, data } =
    await Nachocode.firebase.login(provider);

  if (status === 'success') {
    // 클라이언트가 보낸 uid를 그대로 믿지 말고, 서버에서 ID 토큰을 검증하세요.
    await fetch('/api/login/firebase', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: data.idToken }),
    });
    return;
  }

  // 사용자가 로그인 창을 닫은 경우
  if (statusCode === 499) return;

  console.error('로그인 실패:', errorCode, message);
}

// Android, iOS에서 같은 코드로 동작합니다.
loginWithFirebase('apple');
loginWithFirebase('google');
```

##### **Apple에 이메일만 요청**

```javascript
const result = await Nachocode.firebase.login('apple', {
  permissions: ['email'],
});
```

:::warning Apple은 사용자 정보를 첫 로그인에서만 제공합니다
사용자 정보가 필요하다면 첫 로그인 결과의  
`data.user.email`, `data.user.displayName` 또는 `data.apple.name`을 서버에 바로 저장하세요.  
이후 로그인에서는 값이 없을 수 있습니다.
:::

---

### **`isLoggedIn(provider)`** {#is-logged-in}

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="Android" version="v2.1.2" link="/docs/releases/v2/release-v-2-1#android" /> <BadgeWithVersion type="iOS" version="v2.1.1" link="/docs/releases/v2/release-v-2-1#ios" />

:::warning 주의
_[연동하기](./integrate)에서 사용할 제공자의 연동이 완료되어야 사용할 수 있으며, **Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상**에서만 동작합니다._
:::

#### 타입 정의 {#is-logged-in-types}

```typescript
function isLoggedIn(
  provider: FirebaseLoginProvider
): Promise<FirebaseLoginResult<{ isLoggedIn: boolean }>>;
```

#### 설명 {#is-logged-in-summary}

현재 Firebase 세션이 **해당 제공자로 로그인한 세션인지** 확인합니다.  
예를 들어 Google로 로그인한 상태에서 `isLoggedIn('apple')`을 호출하면 `false`를 반환합니다.

iOS에서는 사용자가 기기 설정에서 앱의 **Apple로 로그인 사용을 중단**한 경우에도 `false`를 반환합니다.

#### 지원 플랫폼 {#is-logged-in-supported-platforms}

`isLoggedIn` 메서드는 **Android 및 iOS** 네이티브 앱 환경에 대응하며, Web에서는 동작하지 않습니다.

| 플랫폼                                                             | 지원 여부 | 비고               |
| ------------------------------------------------------------------ | --------- | ------------------ |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | 앱소스 2.1.2 이상  |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | 앱소스 2.1.1 이상  |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다. |

#### 매개변수 {#is-logged-in-parameters}

| 이름       | 타입                                                | 필수 여부 | 설명                                      |
| ---------- | --------------------------------------------------- | --------- | ----------------------------------------- |
| `provider` | [`FirebaseLoginProvider`](#firebase-login-provider) | ✅        | 로그인 제공자 (`'google'` 또는 `'apple'`) |

#### 반환 값 {#is-logged-in-returns}

`Promise<FirebaseLoginResult<{ isLoggedIn: boolean }>>`를 반환합니다.

- **성공 시** : `status`가 `'success'`이며, `data.isLoggedIn`에 로그인 여부가 담깁니다.  
  로그인되어 있지 않은 것도 실패가 아니라 `isLoggedIn: false`로 전달됩니다.
- **실패 시** : `status`가 `'error'`이며, `errorCode`와 `message`로 원인을 확인할 수 있습니다.

#### 사용 예제 {#is-logged-in-examples}

```javascript
const { status, data } = await Nachocode.firebase.isLoggedIn('apple');

if (status === 'success' && data.isLoggedIn) {
  console.log('Apple로 로그인되어 있습니다.');
} else {
  console.log('Apple로 로그인되어 있지 않습니다.');
}
```

:::info
기기가 네트워크에 연결되어 있지 않으면 로그인한 상태여도 `false`가 반환될 수 있습니다.  
서비스의 로그인 유지 여부는 서버의 세션을 기준으로 판단하세요.
:::

---

### **`getUserData(provider)`** {#get-user-data}

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="Android" version="v2.1.2" link="/docs/releases/v2/release-v-2-1#android" /> <BadgeWithVersion type="iOS" version="v2.1.1" link="/docs/releases/v2/release-v-2-1#ios" />

:::warning 주의
_[연동하기](./integrate)에서 사용할 제공자의 연동이 완료되어야 사용할 수 있으며, **Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상**에서만 동작합니다._
:::

#### 타입 정의 {#get-user-data-types}

```typescript
function getUserData(
  provider: FirebaseLoginProvider
): Promise<FirebaseLoginResult<FirebaseLoginData>>;
```

#### 설명 {#get-user-data-summary}

해당 제공자로 로그인된 **사용자 정보와 유효한 Firebase ID 토큰**을 조회합니다. 로그인 화면은 열리지 않습니다.  
ID 토큰은 발급 후 1시간이 지나면 만료되므로, 서버에 다시 인증해야 할 때 이 메서드로 새 토큰을 받아 사용하세요.

`apple`의 경우 Apple이 제공한 정보(`data.apple`) 중 **`identifier`만** 포함됩니다.

#### 지원 플랫폼 {#get-user-data-supported-platforms}

`getUserData` 메서드는 **Android 및 iOS** 네이티브 앱 환경에 대응하며, Web에서는 동작하지 않습니다.

| 플랫폼                                                             | 지원 여부 | 비고               |
| ------------------------------------------------------------------ | --------- | ------------------ |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | 앱소스 2.1.2 이상  |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | 앱소스 2.1.1 이상  |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다. |

#### 매개변수 {#get-user-data-parameters}

| 이름       | 타입                                                | 필수 여부 | 설명                                      |
| ---------- | --------------------------------------------------- | --------- | ----------------------------------------- |
| `provider` | [`FirebaseLoginProvider`](#firebase-login-provider) | ✅        | 로그인 제공자 (`'google'` 또는 `'apple'`) |

#### 반환 값 {#get-user-data-returns}

[`Promise<FirebaseLoginResult<FirebaseLoginData>>`](#firebase-login-result)를 반환합니다.

- **성공 시** : `status`가 `'success'`이며, `data`에 [`FirebaseLoginData`](#firebase-login-data)가 담깁니다.
- **해당 제공자로 로그인되어 있지 않은 경우** : `status`가 `'error'`, `statusCode`가 `401`입니다.
- **실패 시** : `status`가 `'error'`이며, `errorCode`와 `message`로 원인을 확인할 수 있습니다.

#### 사용 예제 {#get-user-data-examples}

```javascript
const { status, statusCode, message, data } =
  await Nachocode.firebase.getUserData('google');

if (status === 'success') {
  console.log('Firebase 사용자 ID:', data.user.uid);
  console.log('이메일:', data.user.email);
} else if (statusCode === 401) {
  console.log('Google로 로그인되어 있지 않습니다.');
} else {
  console.error('사용자 정보 조회 실패:', message);
}
```

---

### **`logout(provider)`** {#logout}

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="Android" version="v2.1.2" link="/docs/releases/v2/release-v-2-1#android" /> <BadgeWithVersion type="iOS" version="v2.1.1" link="/docs/releases/v2/release-v-2-1#ios" />

:::warning 주의
_[연동하기](./integrate)에서 사용할 제공자의 연동이 완료되어야 사용할 수 있으며, **Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상**에서만 동작합니다._
:::

#### 타입 정의 {#logout-types}

```typescript
function logout(provider: FirebaseLoginProvider): Promise<FirebaseLoginResult>;
```

#### 설명 {#logout-summary}

**해당 제공자로 로그인한 Firebase 세션**을 로그아웃합니다.  
다른 제공자로 로그인한 세션은 그대로 유지됩니다.  
예를 들어 Google로 로그인한 상태에서 `logout('apple')`을 호출하면 로그인 상태가 바뀌지 않고 성공 결과를 반환합니다.

- **Apple** : 앱의 Firebase 세션만 종료되며, 사용자의 Apple 계정과 앱의 연결은 유지됩니다.
- **Google** : iOS에서는 Google 계정과 앱의 연결도 해제되어, 다음 로그인에서 동의 화면이 다시 표시될 수 있습니다.

#### 지원 플랫폼 {#logout-supported-platforms}

`logout` 메서드는 **Android 및 iOS** 네이티브 앱 환경에 대응하며, Web에서는 동작하지 않습니다.

| 플랫폼                                                             | 지원 여부 | 비고               |
| ------------------------------------------------------------------ | --------- | ------------------ |
| ![Android](https://img.shields.io/badge/Android-gray?logo=android) | ✅        | 앱소스 2.1.2 이상  |
| ![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)           | ✅        | 앱소스 2.1.1 이상  |
| ![Web](/img/docs/chrome-badge.svg)                                 | ❌        | 지원하지 않습니다. |

#### 매개변수 {#logout-parameters}

| 이름       | 타입                                                | 필수 여부 | 설명                                      |
| ---------- | --------------------------------------------------- | --------- | ----------------------------------------- |
| `provider` | [`FirebaseLoginProvider`](#firebase-login-provider) | ✅        | 로그인 제공자 (`'google'` 또는 `'apple'`) |

#### 반환 값 {#logout-returns}

[`Promise<FirebaseLoginResult>`](#firebase-login-result)를 반환합니다.

- **성공 시** : `status`가 `'success'`, `statusCode`가 `200`입니다. `data`는 없습니다.
- **실패 시** : `status`가 `'error'`이며, `errorCode`와 `message`로 원인을 확인할 수 있습니다.

#### 사용 예제 {#logout-examples}

```javascript
const result = await Nachocode.firebase.logout('apple');

if (result.status === 'success') {
  // 서비스의 로그인 세션도 함께 종료하세요.
  await fetch('/api/logout', { method: 'POST' });
} else {
  console.error('로그아웃 실패:', result.errorCode, result.message);
}
```

:::info
`logout()`은 앱의 Firebase 세션만 종료합니다. 서비스가 직접 발급한 쿠키나 세션은 따로 지워야 합니다.
:::

---

## **서버에서 ID 토큰 검증하기** {#verify-id-token}

`data.idToken`은 **Firebase ID 토큰**입니다. 제공자(Apple·Google)와 플랫폼(Android·iOS)에 관계없이 **같은 방법으로 검증**할 수 있습니다. 아래는 Node.js에서 Firebase Admin SDK를 사용하는 예제입니다.

```javascript
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// 앱의 푸시 알림 설정에 등록한 것과 같은 Firebase 프로젝트를 사용합니다.
initializeApp({ projectId: 'your-firebase-project-id' });

export async function verifyFirebaseLogin(idToken) {
  // 서명, 만료 시간, 프로젝트를 확인합니다. 올바르지 않으면 오류가 발생합니다.
  const decoded = await getAuth().verifyIdToken(idToken);

  return {
    uid: decoded.uid,
    email: decoded.email,
    provider: decoded.firebase.sign_in_provider, // 'apple.com' | 'google.com'
    // Apple 사용자 고유 식별자 (apple.login의 identifier와 같은 값)
    appleIdentifier: decoded.firebase.identities['apple.com']?.[0],
  };
}
```

:::danger 클라이언트가 보낸 사용자 정보를 그대로 믿지 마세요
`uid`, `email`, `identifier`는 클라이언트에서 바꿔 보낼 수 있는 값입니다.  
반드시 서버에서 ID 토큰을 검증한 뒤, **검증된 토큰에 담긴 값**으로 사용자를 확인하세요.
:::

다른 언어의 예제와 자세한 내용은 [**Firebase 공식 문서 - ID 토큰 확인**](https://firebase.google.com/docs/auth/admin/verify-id-tokens?hl=ko)을 참고하세요.

---

## **Firebase 세션 알아두기** {#firebase-session}

- **앱의 Firebase 로그인 세션은 하나입니다.** Apple로 로그인한 상태에서 Google로 로그인하면, 이전 Apple 세션은 Google 세션으로 바뀝니다. 여러 계정을 동시에 유지할 수 없습니다.
- **로그인 상태는 앱을 다시 실행해도 유지됩니다.** 서비스에서 로그아웃할 때 `logout()`도 함께 호출하세요.
- **`google` 네임스페이스와 세션을 공유합니다.** `google.login()`으로 로그인하면 `firebase.isLoggedIn('google')`도 `true`를 반환합니다.
- **`apple` 네임스페이스와는 세션을 공유하지 않습니다.** `apple.login()`은 Firebase를 사용하지 않으므로 Firebase 세션이 만들어지지 않습니다.
- **같은 이메일의 계정은 하나의 사용자로 연결될 수 있습니다.** Firebase 프로젝트 설정에 따라 Apple과 Google로 각각 로그인한 사용자가 같은 `uid`를 가질 수 있습니다.
- **웹에서도 같은 사용자로 로그인할 수 있습니다.** 웹 브라우저에서는 같은 Firebase 프로젝트로 Firebase JavaScript SDK의 [Apple 로그인](https://firebase.google.com/docs/auth/web/apple?hl=ko), [Google 로그인](https://firebase.google.com/docs/auth/web/google-signin?hl=ko)을 사용하세요.

:::tip Firebase 공식 문서
자세한 내용은 [**Firebase 공식 문서 - 프로젝트의 사용자**](https://firebase.google.com/docs/auth/users?hl=ko)를 참고하세요.
:::

---

## **Firebase 로그인 상태 코드와 에러 코드** {#firebase-login-codes}

### 상태 코드 {#firebase-login-status-codes}

| `statusCode` | 설명                                                                       | 권장하는 처리                                                                                     |
| ------------ | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `200`        | 성공                                                                       | -                                                                                                 |
| `400`        | 요청을 보내지 못했습니다. (ex. 웹 환경, 앱소스 버전 미달, 잘못된 매개변수) | `errorCode`로 원인을 확인합니다.                                                                  |
| `401`        | 해당 제공자로 로그인되어 있지 않습니다. _(`getUserData()`)_                | 로그인 버튼을 표시합니다.                                                                         |
| `404`        | 해당 제공자의 로그인 기능 없이 빌드된 앱입니다.                            | [연동하기](./integrate)를 확인하고 다시 빌드합니다.                                               |
| `499`        | 사용자가 로그인을 취소했습니다.                                            | 안내 없이 로그인 화면을 유지합니다.                                                               |
| `500`        | 그 밖의 이유로 실패했습니다.                                               | `message`로 원인을 확인합니다. ([로그인이 되지 않을 때](./integrate#apple-login-troubleshooting)) |

### 에러 코드 {#firebase-login-error-codes}

앱에서 전달되는 에러 코드는 플랫폼에 따라 `NNA`(Android) 또는 `NNI`(iOS)로 표기됩니다.

| 에러 코드                          | `statusCode` | 설명                                                                                                                                                                                                                                                                                                      |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ERR-NNA-EAA-01`, `ERR-NNI-EAA-01` | `499`        | 사용자가 Apple 로그인을 취소했습니다.                                                                                                                                                                                                                                                                     |
| `ERR-NNA-EAA-02`, `ERR-NNI-EAA-02` | `500`        | Apple 로그인 중 알 수 없는 오류가 발생했습니다.                                                                                                                                                                                                                                                           |
| `ERR-NNA-EAA-03`, `ERR-NNI-EAA-03` | `401`        | Apple로 로그인되어 있지 않습니다.                                                                                                                                                                                                                                                                         |
| `ERR-NNA-EAA-99`, `ERR-NNI-EAA-99` | `500`        | Apple 로그인에 실패했습니다. `message`에 원인이 담깁니다.                                                                                                                                                                                                                                                 |
| `ERR-NNA-EGA-01`, `ERR-NNI-EGA-01` | `499`        | 사용자가 Google 로그인을 취소했습니다.                                                                                                                                                                                                                                                                    |
| `ERR-NNA-EGA-02`, `ERR-NNI-EGA-02` | `401`        | Google로 로그인되어 있지 않습니다.                                                                                                                                                                                                                                                                        |
| `ERR-NNA-EGA-03`, `ERR-NNI-EGA-03` | `500`        | Google 로그인 후 Firebase 인증에 실패했습니다.                                                                                                                                                                                                                                                            |
| `ERR-NNI-EGA-99`                   | `500`        | Google 로그인에 실패했습니다. `message`에 원인이 담깁니다. _(iOS)_                                                                                                                                                                                                                                        |
| `ERR-NNA-EGA-{번호}`               | `500`        | Google 로그인에 실패했습니다. 번호는 [Google Play 서비스의 상태 코드](https://developers.google.com/android/reference/com/google/android/gms/common/api/CommonStatusCodes)입니다. `10`이면 Firebase에 등록한 [디지털 지문](../google/integrate#prerequisite-step-5)과 구성 파일을 확인하세요. _(Android)_ |

SDK에서 요청을 확인하면서 전달하는 에러 코드는 `ERR-NS-IFA-` 뒤에 두 자리 숫자가 붙습니다.  
첫 번째 숫자는 메서드(`0`: `login`, `1`: `isLoggedIn`, `2`: `getUserData`, `3`: `logout`),  
두 번째 숫자는 원인을 나타냅니다. (ex. `ERR-NS-IFA-03`: 앱소스 버전 미달로 `login()` 실패)

| 두 번째 숫자 | `statusCode` | 설명                                                                          |
| ------------ | ------------ | ----------------------------------------------------------------------------- |
| `1`          | `400`        | SDK가 초기화되지 않았습니다.                                                  |
| `2`          | `400`        | 웹 환경에서 호출했습니다.                                                     |
| `3`          | `400`        | 앱소스 버전이 Android 2.1.2, iOS 2.1.1 미만입니다.                            |
| `4`          | `400`        | `provider`가 올바르지 않습니다.                                               |
| `5`          | `400`        | `permissions`가 올바르지 않습니다. _(`login()`)_                              |
| `9`          | `500`        | 응답에 Firebase ID 토큰 또는 `uid`가 없습니다. _(`login()`, `getUserData()`)_ |

---

:::tip **Firebase 콘솔 활용**
로깅된 이벤트와 사용자 속성은 [**Firebase 콘솔**](https://console.firebase.google.com/)의 Analytics 섹션에서 확인할 수 있습니다.

- **실시간 데이터**: DebugView에서 실시간으로 이벤트 확인
- **이벤트 분석**: Events 탭에서 이벤트별 통계 확인
- **사용자 속성**: Audiences 탭에서 사용자 세그먼트 생성
- **전환 추적**: Conversions 탭에서 주요 전환 이벤트 추적

:::

---
