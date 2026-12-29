---
sidebar_label: 연동하기
pagination_label: 연동하기 (Integrate)
description: nachocode SDK의 `firebase` 네임스페이스를 사용하기 위한 필수 사전 준비 절차를 설명합니다. Firebase 프로젝트와 nachocode 대시보드에서 Firebase Analytics, Firebase 로그인(Apple·구글)을 연동하는 상세한 방법을 제공합니다.
keywords:
  [
    Firebase Analytics,
    파이어베이스 애널리틱스,
    Firebase 연동,
    Firebase 이벤트,
    Firebase 사용자 속성,
    firebase analytics,
    firebase integration,
    firebase event logging,
    Firebase 로그인,
    파이어베이스 로그인,
    Firebase 애플 로그인,
    안드로이드 애플 로그인,
    Android 애플 로그인,
    Firebase 구글 로그인,
    firebase apple login,
    firebase authentication,
    android sign in with apple,
  ]
image: /img/docs/thumbnails/SDK/firebase.png
---

# 파이어베이스 (`firebase`) - 연동하기

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/SDK/firebase.png'/>

> 🚀 **추가된 버전 :** <BadgeWithVersion type="SDK" version="v1.11.0" link="/docs/releases/v1/sdk/release-v-1-11-0" /> <BadgeWithVersion type="Android" version="v1.11.0" link="/docs/releases/v1/app-source/android/release-v-1-11-0" /> <BadgeWithVersion type="iOS" version="v1.11.0" link="/docs/releases/v1/app-source/ios/release-v-1-11-0" />  
> 🔔 **최신화 일자:** 2026-12-29

`firebase` 네임스페이스는 **Firebase Analytics**와 **Firebase 로그인** 기능을 제공합니다. 기능마다 필요한 준비가 다르므로, 사용할 기능의 연동 절차를 진행해 주세요.

| 기능                                                          | 연동 절차                             | 지원 버전                                              |
| ------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------ |
| [Firebase Analytics](./reference#log-event)                   | [필수 선행 작업](#prerequisite)       | SDK 1.11.0 이상, 앱소스 1.11.0 이상                    |
| [Apple 로그인](./reference#login) (`firebase.login('apple')`) | [Apple 로그인 연동하기](#apple-login) | SDK 2.1.0, Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상 |
| [구글 로그인](./reference#login) (`firebase.login('google')`) | [구글 로그인 연동하기](#google-login) | SDK 2.1.0, Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상 |

---

## **필수 선행 작업** {#prerequisite}

nachocode SDK로 **Firebase Analytics 기능**을 사용하기 위해서는 아래 사항이 먼저 완료되어야 합니다.

### 1. [Firebase Console](https://firebase.google.com/?hl=ko) 접속 {#prerequisite-step-1}

- **[firebase.google.com](https://firebase.google.com/?hl=ko)에 접속 후, [Go to console] 버튼 클릭**

![firebase_console](/img/docs/firebase/firebase_console.png)

<br/>

### 2. Firebase Analytics 사용 설정 확인 {#prerequisite-step-2}

- **[ Analytics Dashboard ]에서 Google 애널리틱스가 활성화되어 있는지 확인**

![firebase_console_analytics_dashboard](/img/docs/firebase/firebase_console_analytics_dashboard.png)

<br/>

### 3. `GoogleService-Info.plist` 파일 다운로드 {#prerequisite-step-3}

- **`GoogleService-Info.plist` 를 다운받은 후, [ 프로젝트 설정 ] 클릭**

![firebase_authentication_login_methods_complete](/img/docs/google/firebase_authentication_login_methods_complete.png)

<br/>

### 4. `google-services.json` 파일 다운로드 {#prerequisite-step-4}

![firebase_download_google_services](/img/docs/google/firebase_download_google_services.png)

<br/>

### 5. [nachocode 대시보드](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에서 구성 파일 업로드 {#prerequisite-step-5}

- **[ 앱 기능 > 푸시 알림 > 설정 ]에서 다운받은 파일 업로드**

> **안드로이드 앱 푸시 설정** - `google-services.json`

![nachocode_android_app_push_settings_google-services](/img/docs/firebase/nachocode_android_app_push_settings_google-service.png)

> **iOS 앱 푸시 설정** - `GoogleService-Info.plist`

![nachocode_ios_app_push_settings_google-service-info](/img/docs/firebase/nachocode_ios_app_push_settings_googleservice-info.png)

:::warning
**이미 푸시 설정이 되어있더라도 Firebase Analytics 사용을 위해 최신 구성 파일을 업로드해야 합니다.**
:::

<br/>

### 5. [nachocode 대시보드](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에서 재빌드 {#prerequisite-step-5}

- **[ 앱 빌드 ]에서 [ 새 버전 만들기 ] 버튼을 클릭하여 새 버전의 앱 빌드**

![nachocode_build_android_new_version](/img/docs/android/nachocode_build_android_new_version.png)

:::warning
Firebase Analytics 기능은 새로 빌드된 버전의 앱부터 적용됩니다.
:::

---

## **Apple 로그인 연동하기** {#apple-login}

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="Android" version="v2.1.2" link="/docs/releases/v2/release-v-2-1#android" /> <BadgeWithVersion type="iOS" version="v2.1.1" link="/docs/releases/v2/release-v-2-1#ios" />

[`firebase.login('apple')`](./reference#login)로 **Android와 iOS 모두에서** Apple 로그인을 제공하려면 아래 작업을 먼저 완료해야 합니다.

설정하는 곳은 **Firebase Console**, **Apple Developer**, **nachocode 대시보드** 세 곳이며, 플랫폼에 따라 필요한 단계가 다릅니다.

| 단계                                               | 설정하는 곳        | Android | iOS |
| -------------------------------------------------- | ------------------ | ------- | --- |
| [1. 푸시 알림 설정 확인](#apple-login-step-1)      | nachocode 대시보드 | ✅      | ✅  |
| [2. Apple 제공업체 사용 설정](#apple-login-step-2) | Firebase Console   | ✅      | ✅  |
| [3. 서비스 ID 등록](#apple-login-step-3)           | Apple Developer    | ✅      | -   |
| [4. 비공개 키 생성](#apple-login-step-4)           | Apple Developer    | ✅      | -   |
| [5. OAuth 코드 흐름 구성](#apple-login-step-5)     | Firebase Console   | ✅      | -   |
| [6. 디지털 지문 등록](#apple-login-step-6)         | Firebase Console   | ✅      | -   |
| [7. 애플 로그인 토글 활성화](#apple-login-step-7)  | nachocode 대시보드 | ✅      | ✅  |
| [8. 재빌드](#apple-login-step-8)                   | nachocode 대시보드 | ✅      | ✅  |

:::info Android는 왜 단계가 더 많나요?
iOS에는 Apple 로그인이 시스템 기능으로 내장되어 있지만, Android에는 없습니다.  
그래서 Android 앱은 Firebase가 여는 **Apple 웹 로그인 화면**을 사용하며,  
이 화면을 쓰기 위해 Apple Developer에 서비스 ID와 비공개 키를 등록해야 합니다.
:::

:::warning 준비물
[Apple Developer Program](https://developer.apple.com/programs/)에 가입된 계정이 필요합니다. Android 앱에서만 사용하는 경우에도 필요합니다.
:::

### 1. [nachocode 대시보드](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에서 푸시 알림 설정 확인 {#apple-login-step-1}

- **[ 앱 기능 > 푸시 알림 > 설정 ]에 Firebase 구성 파일이 등록되어 있는지 확인**

Firebase 로그인은 **푸시 알림 설정에 등록한 Firebase 프로젝트를 그대로 사용**합니다.  
푸시 알림이 꺼져 있으면 애플 로그인을 켤 수 없으니, 아직 설정하지 않았다면 [구성 파일 다운로드](#prerequisite-step-3)부터 업로드까지 먼저 진행해 주세요.

<br/>

### 2. [Firebase Console](https://console.firebase.google.com/)에서 Apple 제공업체 사용 설정 {#apple-login-step-2}

- **[ 프로젝트 > Authentication > 로그인 방법 ]에서 추가 제공업체로 [ Apple ] 선택 후 사용 설정**

![firebase_authentication_login_methods](/img/docs/google/firebase_authentication_login_methods.png)

화면에 표시되는 **승인 콜백 URL**은 다음 단계에서 사용하므로 복사해 두세요. 형식은 아래와 같습니다.

```text
https://{Firebase 프로젝트 ID}.firebaseapp.com/__/auth/handler
```

:::info iOS 앱에서만 사용하는 경우
사용 설정 후 저장하고 [7단계](#apple-login-step-7)로 이동하세요. 3~6단계는 Android 앱에 필요한 설정입니다.
:::

<br/>

### 3. [Apple Developer](https://developer.apple.com/account/resources/identifiers/list/serviceId)에서 서비스 ID 등록 {#apple-login-step-3}

1. **[ Certificates, Identifiers & Profiles > Identifiers ]에서 [ + ] 버튼을 누르고 [ Services IDs ] 선택**
2. 설명(Description)과 식별자(Identifier)를 입력하고 등록합니다.  
   식별자는 앱의 번들 ID와 다르게 지정합니다. (ex. `com.nachocode.myapp.signin`)
3. 등록한 서비스 ID를 다시 선택해 **[ Sign In with Apple ]** 을 체크하고 **[ Configure ]** 를 누릅니다.
4. 아래 값을 입력하고 **[ Done ] → [ Continue ] → [ Save ]** 까지 눌러 저장합니다.

| 항목                       | 입력할 값                                                  |
| -------------------------- | ---------------------------------------------------------- |
| **Primary App ID**         | 로그인을 연결할 앱의 App ID                                |
| **Domains and Subdomains** | `{Firebase 프로젝트 ID}.firebaseapp.com`                   |
| **Return URLs**            | [2단계](#apple-login-step-2)에서 복사한 승인 콜백 URL 전체 |

:::tip Primary App ID 목록에 앱이 보이지 않나요?
**[ Identifiers ]** 에서 앱의 App ID를 선택해 **[ Sign In with Apple ]** 을 먼저 켜고 저장한 뒤 다시 시도하세요.
:::

<br/>

### 4. [Apple Developer](https://developer.apple.com/account/resources/authkeys/list)에서 비공개 키 생성 {#apple-login-step-4}

1. **[ Certificates, Identifiers & Profiles > Keys ]에서 [ + ] 버튼 클릭**
2. 키 이름을 입력하고 **[ Sign In with Apple ]** 을 체크한 뒤, **[ Configure ]** 에서 3단계와 같은 Primary App ID를 선택합니다.
3. 등록을 마치면 표시되는 **Key ID**를 기록하고 **`.p8` 파일**을 다운로드합니다.

:::danger `.p8` 파일은 한 번만 다운로드할 수 있습니다
다시 받을 수 없으니 안전한 곳에 보관하세요. 비밀 키이므로 코드 저장소나 메신저에 올리지 마세요.
:::

<br/>

### 5. [Firebase Console](https://console.firebase.google.com/)에서 OAuth 코드 흐름 구성 {#apple-login-step-5}

- **[ Authentication > 로그인 방법 > Apple ]에서 서비스 ID를 입력하고, [ OAuth 코드 흐름 구성 ]을 펼쳐 나머지 값을 입력 후 저장**

| 항목            | 입력할 값                                                                                                               |
| --------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **서비스 ID**   | [3단계](#apple-login-step-3)에서 등록한 서비스 ID의 식별자                                                              |
| **Apple 팀 ID** | [Apple Developer](https://developer.apple.com/account) 멤버십 세부 사항의 팀 ID                                         |
| **키 ID**       | [4단계](#apple-login-step-4)에서 생성한 키의 Key ID                                                                     |
| **비공개 키**   | `.p8` 파일을 텍스트 편집기로 열어 `-----BEGIN PRIVATE KEY-----`부터 `-----END PRIVATE KEY-----`까지 전체를 붙여 넣은 값 |

:::warning
콘솔에는 선택 사항으로 표시되지만 **Android 앱에서는 필수**입니다. 입력하지 않으면 Android에서 로그인이 실패합니다.
:::

<br/>

### 6. [Firebase Console](https://console.firebase.google.com/)에 Android 디지털 지문 등록 {#apple-login-step-6}

- **[ 프로젝트 설정 > 내 앱 > Android 앱 ]에서 [ 디지털 지문 추가 ]를 눌러 SHA-1 지문 등록**

![firebase_android_add_fingerprint](/img/docs/google/firebase_android_add_fingerprint.png)

등록해야 하는 지문은 두 가지입니다. Google 로그인을 연동하면서 이미 등록했다면 이 단계는 건너뛰어도 됩니다.

| 지문                        | 확인하는 곳                                                                                                                                       |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **앱 빌드의 SHA-1 지문**    | nachocode 대시보드 **[ 앱 구성 > 개발자 설정 > 안드로이드 네이티브 설정 ]** ([자세히 보기](../google/integrate#prerequisite-step-1))              |
| **앱 서명 키의 SHA-1 지문** | Google Play Console **[ Google Play로 보호됨 > Play 스토어 보호 > Play 앱 서명 관리 ]** ([자세히 보기](../google/integrate#prerequisite-step-10)) |

지문을 등록한 뒤 **`google-services.json`을 다시 다운로드**해 nachocode 대시보드의 **[ 앱 기능 > 푸시 알림 > 설정 ]** 에 업로드합니다.

:::warning
앱 서명 키의 지문을 등록하지 않으면 **Play 스토어에서 설치한 앱에서만** 로그인이 실패할 수 있습니다. 안드로이드 앱 출시 전에 꼭 확인해 주세요.
:::

<br/>

### 7. [nachocode 대시보드](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에서 토글 활성화 {#apple-login-step-7}

- **[ 앱 구성 > 연동 > Firebase ]에서 [ 애플 로그인(firebase) 사용 ] 토글을 활성화하고 저장**

![nachocode_dashboard_firebase_apple_login](/img/docs/firebase/nachocode_dashboard_firebase_apple_login.png)

:::info [ 연동 > Apple ]의 [ 애플 로그인 사용 ] 토글과는 다릅니다
그 토글은 iOS 전용인 [`apple` 네임스페이스](../apple/integrate)를 위한 설정입니다. 두 토글을 함께 켤 수 있습니다.
:::

<br/>

### 8. [nachocode 대시보드](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에서 재빌드 {#apple-login-step-8}

- **[ 앱 빌드 ]에서 [ 새 버전 만들기 ] 버튼을 클릭하여 새 버전의 앱 빌드**

![nachocode_build_ios_new_version](/img/docs/apple/nachocode_build_ios_new_version.png)

:::info
iOS 앱을 빌드하면 [Apple Developer](https://developer.apple.com/account/resources/identifiers/list)의 앱 식별자에 **[ Sign In with Apple ]** 기능이 자동으로 추가됩니다.
:::

:::warning
Firebase 로그인은 새로 빌드된 버전의 앱부터 적용됩니다.
:::

연동을 마쳤다면 [`login()` 레퍼런스](./reference#login)를 참고해 로그인 버튼을 구현하세요.

<br/>

### 로그인이 되지 않을 때 {#apple-login-troubleshooting}

로그인 결과의 `statusCode`, `errorCode`, `message`로 원인을 찾을 수 있습니다.

| 결과                                                      | 원인과 해결 방법                                                                                                                                          |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `statusCode`가 `404`                                      | 애플 로그인 없이 빌드된 앱입니다. [토글을 활성화](#apple-login-step-7)하고 다시 빌드하세요.                                                               |
| `errorCode`가 `ERR-NS-IFA-03`                             | 앱소스 버전이 Android 2.1.2, iOS 2.1.1 미만입니다. [새 버전의 앱을 빌드](#apple-login-step-8)하세요.                                                      |
| `message`에 `Code flow is not enabled` 포함               | _(Android)_ OAuth 코드 흐름이 구성되지 않았습니다. [5단계](#apple-login-step-5)의 값을 모두 입력하고 저장하세요.                                          |
| `message`에 `INVALID_CERT_HASH` 포함                      | _(Android)_ 앱의 디지털 지문이 Firebase에 없습니다. [6단계](#apple-login-step-6)를 진행하고 다시 빌드하세요.                                              |
| Apple 화면에 `invalid_request` 또는 `invalid_client` 표시 | _(Android)_ 서비스 ID 또는 Return URL이 서로 다릅니다. [3단계](#apple-login-step-3)의 Return URL과 [5단계](#apple-login-step-5)의 서비스 ID를 확인하세요. |

---

## **Google 로그인 연동하기** {#google-login}

- _since :_ <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="Android" version="v2.1.2" link="/docs/releases/v2/release-v-2-1#android" /> <BadgeWithVersion type="iOS" version="v2.1.1" link="/docs/releases/v2/release-v-2-1#ios" />

[`firebase.login('google')`](./reference#login)은 [`google` 네임스페이스](../google/reference)와 **같은 설정**을 사용합니다.

- **Google 로그인을 처음 연동하는 경우** : [구글 (`google`) - 연동하기](../google/integrate)의 절차를 모두 진행합니다.
- **이미 `google` 네임스페이스를 사용 중인 경우** : 추가 설정 없이 **Android 앱소스 2.1.2, iOS 앱소스 2.1.1 이상**으로 새 버전의 앱을 빌드하면 됩니다.

---

:::tip **지원팀 연락처**
설정 과정에서 문제가 발생하거나 질문이 있으시면 언제든지 연락주세요.

**이메일**: [support@nachocode.io](mailto:support@nachocode.io)  
**응답 시간**: 영업일 기준 1~2일 이내
:::

---
