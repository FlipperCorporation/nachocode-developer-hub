---
sidebar_label: Android 비밀번호 자동완성
pagination_label: Android 비밀번호 자동완성 (Autofill)
description: nachocode로 만든 Android 앱의 로그인 화면에서 저장된 비밀번호를 자동완성하는 방법을 안내합니다. 앱 서명 키의 SHA-256 지문 확인부터 assetlinks.json 배포, 적용 확인까지 단계별로 설명합니다.
keywords:
  [
    비밀번호 자동완성,
    비밀번호 저장,
    안드로이드 비밀번호 자동완성,
    안드로이드 비밀번호 저장,
    웹뷰 비밀번호 자동완성,
    웹뷰 로그인,
    자동 로그인,
    Google 비밀번호 관리자,
    삼성 패스,
    Android Autofill,
    디지털 에셋 링크,
    Digital Asset Links,
    assetlinks.json,
    get_login_creds,
    SHA-256,
    앱 서명 키,
    업로드 키,
    Android,
  ]
image: /img/docs/thumbnails/SDK/authentication.png
---

# Android 비밀번호 자동완성 (Autofill) {#android-password-autofill}

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/SDK/authentication.png'/>

> 🔔 **최신화 일자:** 2026-12-30

![Android Only](https://img.shields.io/badge/Android-Only-gray?logo=android)

사용자가 로그인할 때마다 아이디와 비밀번호를 직접 입력하지 않도록,  
Android 앱의 로그인 화면에서 **저장된 비밀번호를 자동완성**하는 방법을 안내합니다.

---

## 비밀번호 자동완성 이해하기 {#understand-password-autofill}

### 왜 도메인 연결이 필요한가요? {#why-setup-needed}

Android에서는 Google 비밀번호 관리자, 삼성 패스처럼 사용자가 기기에서 선택한 **자동완성 서비스**가 비밀번호를 저장하고 제안합니다.

앱의 웹뷰에서 로그인 페이지를 열면, 자동완성 서비스는 **그 페이지의 도메인과 앱이 서로 연결되어 있는지** 확인합니다. 다른 앱이 웹사이트의 비밀번호를 가져가지 못하게 하기 위해서입니다. 연결을 확인할 수 없으면 계정을 제안하지 않거나, 사용자에게 한 번 더 확인을 요청할 수 있습니다.

이 연결을 증명하는 파일이 웹 서버에 배포하는 **`assetlinks.json`**(디지털 에셋 링크)입니다.

:::info Android 공식 문서
➡️ [AutofillService - **Web security**](https://developer.android.com/reference/android/service/autofill/AutofillService#web-security)
:::

---

### 동작 흐름 {#how-it-works}

1. 사용자가 앱에서 아이디와 비밀번호를 입력해 로그인합니다.
2. 기기의 자동완성 서비스가 **비밀번호 저장을 제안**합니다.
3. 다음 로그인부터 입력란을 누르면, 자동완성 서비스가 `assetlinks.json`으로 도메인과 앱의 연결을 확인하고 **저장된 계정을 제안**합니다.

:::info iOS 앱도 제공하고 있나요?
iOS는 필요한 파일과 설정이 다릅니다. [iOS 비밀번호 자동완성 가이드](/docs/guide/password-autofill/ios)를 참고하세요.
:::

---

### 구현 요건 {#requirements}

- **HTTPS로 서비스하는 자체 도메인**과 해당 웹 서버에 파일을 배포할 수 있는 권한
- **Android 8.0 이상** 기기와 자동완성 서비스 설정

nachocode 대시보드에 추가로 설정할 항목은 없으며, SDK를 호출할 필요도 없습니다.

---

## 비밀번호 자동완성 설정하기 {#set-up-password-autofill}

### 1. 앱 서명 키의 SHA-256 지문 확인 {#check-sha256-fingerprints}

`assetlinks.json`에는 앱을 서명한 키의 **SHA-256 지문**을 등록합니다.  
설치 경로에 따라 앱을 서명한 키가 다르므로 **아래 두 지문을 모두 확인**하세요.

| 지문                          | 확인하는 곳                                                                                  | 필요한 경우                                       |
| ----------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| **앱 빌드의 SHA-256 지문**    | nachocode 대시보드 <br/>**[ 앱 구성 > 개발자 설정 > 안드로이드 네이티브 설정 ]**             | nachocode에서 빌드한 **APK를 설치해 테스트**할 때 |
| **앱 서명 키의 SHA-256 지문** | Google Play Console <br/>**[ Google Play로 보호됨 > Play 스토어 보호 > Play 앱 서명 관리 ]** | 사용자가 **Play 스토어에서 설치**한 앱            |

:::info 지문이 왜 두 개인가요?
nachocode가 발급한 키는 APK를 서명하고, Play Console에 앱을 올릴 때 **업로드 키**로 사용됩니다.  
[Play 앱 서명](https://support.google.com/googleplay/android-developer/answer/9842756)을 사용하는 앱은 Google이 업로드된 앱을 **앱 서명 키**로 다시 서명해 배포하므로,  
스토어에서 설치한 앱의 지문은 대시보드의 지문과 다릅니다.
:::

#### 1-1. nachocode 대시보드에서 앱 빌드의 지문 확인 {#check-nachocode-fingerprint}

![nachocode_developer_android_sha](/img/docs/android/nachcoode_developer_android_sha.png)

안드로이드 앱을 한 번 이상 빌드해야 지문이 표시됩니다.

#### 1-2. Google Play Console에서 앱 서명 키의 지문 확인 {#check-play-console-fingerprint}

![google_console_fingerprint_sha256](/img/docs/android/google_play_console_fingerprint_sha256.png)

**[ 앱 서명 키 인증서 ]** 항목의 **[ SHA-256 인증서 지문 ]** 을 복사합니다.

:::warning
앱 서명 키의 지문을 빠뜨리면 테스트용 APK에서는 동작하지만 **Play 스토어에서 설치한 앱에서는 동작하지 않을 수 있습니다.**  
배포 전에 꼭 확인해 주세요.
:::

---

### 2. 웹 서버에 Asset Links 파일 배포 {#publish-asset-links}

아래 내용으로 파일을 만들어 `https://{도메인}/.well-known/assetlinks.json` 경로로 제공하세요.

```json
[
  {
    "relation": [
      "delegate_permission/common.handle_all_urls",
      "delegate_permission/common.get_login_creds"
    ],
    "target": {
      "namespace": "android_app",
      "package_name": "com.nachocode.myapp",
      "sha256_cert_fingerprints": [
        "AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90",
        "12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90:AB:CD:EF"
      ]
    }
  }
]
```

- `relation`
  - `common.get_login_creds` : 웹사이트의 로그인 정보를 앱에서 사용할 수 있게 합니다. **비밀번호 자동완성에 필요한 값**입니다.
  - `common.handle_all_urls` : [앱 링크](../deep-link/app-link)에 사용하는 값입니다.
- `package_name`
  - 앱의 Android 패키지 이름입니다. ([확인 방법](/docs/guide/check-store-id#check-android-store-id))
- `sha256_cert_fingerprints`
  - [1단계](#check-sha256-fingerprints)에서 확인한 **두 지문을 모두** 넣습니다. 순서는 상관없습니다.

#### 이미 앱 링크를 사용 중인 경우 {#asset-links-with-app-link}

[앱 링크](../deep-link/app-link)도 같은 파일을 사용합니다. 파일을 새로 만들지 말고, 기존 파일에서 아래 두 가지를 확인하세요.

- `relation`에 **`delegate_permission/common.get_login_creds`** 가 있나요? 앱 링크용 `handle_all_urls`만 있다면 추가합니다.
- `sha256_cert_fingerprints`에 **두 지문이 모두** 있나요?

두 가지가 모두 들어 있다면 파일을 수정할 필요가 없습니다.

:::warning 주의사항

- `Content-Type`은 `application/json`으로 제공합니다.
- **리다이렉트 없이** HTTPS로 바로 응답해야 합니다.
- `www.example.com`과 `example.com`은 **서로 다른 도메인**입니다. 로그인 페이지가 있는 도메인마다 각각 파일을 제공해야 합니다.

:::

---

### 3. 로그인 폼에 `autocomplete` 속성 추가 {#login-form}

자동완성 서비스가 아이디와 비밀번호 입력란을 정확히 구분하도록 `autocomplete` 속성을 지정합니다.

```html
<form id="login-form">
  <input type="email" name="username" autocomplete="username" />
  <input type="password" name="password" autocomplete="current-password" />
  <button type="submit">로그인</button>
</form>
```

| 입력란                               | `autocomplete` 값  |
| ------------------------------------ | ------------------ |
| 아이디 또는 이메일                   | `username`         |
| 로그인 비밀번호                      | `current-password` |
| 회원가입·비밀번호 변경의 새 비밀번호 | `new-password`     |

:::info `savePassword()`는 호출하지 않아도 됩니다
[`Nachocode.authentication.savePassword()`](/docs/sdk/namespaces/authentication#save-password)는 iOS 전용입니다. Android에서는 자동완성 서비스가 직접 저장을 제안합니다.
:::

---

## 적용 확인하기 {#check}

1. **파일 확인** : 브라우저에서 아래 두 주소를 열어 확인합니다. 두 번째 주소는 Google이 인식한 연결 정보를 보여줍니다. 앱의 패키지 이름과 **두 지문이 모두** 표시되어야 합니다.

   ```text
   https://www.example.com/.well-known/assetlinks.json
   https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://www.example.com&relation=delegate_permission/common.get_login_creds
   ```

2. **자동완성 서비스 확인** : 기기의 **설정**에서 `자동 완성`을 검색해, 사용할 서비스(Google, 삼성 패스 등)가 선택되어 있는지 확인합니다.
3. **저장 확인** : 앱에서 로그인하고 비밀번호 저장이 제안되는지 확인합니다.
4. **자동완성 확인** : 로그아웃한 뒤 입력란을 눌러 저장한 계정이 제안되는지 확인합니다.

:::tip 두 가지 방법으로 설치해 확인하세요
nachocode에서 빌드한 **APK**와 **Play 스토어에서 설치한 앱**은 서명 키가 다릅니다.  
출시 전에는 Play Console의 내부 테스트로 배포한 앱에서도 확인하는 것을 권장합니다.
:::

---

## 문제 해결 {#troubleshooting}

| 증상                                                | 확인할 내용                                                                                                                                                                            |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 테스트용 APK에서만 동작함                           | [앱 서명 키의 지문](#check-play-console-fingerprint)이 `assetlinks.json`에 있는지 확인하세요.                                                                                          |
| Play 스토어에서 설치한 앱에서만 동작함              | [앱 빌드의 지문](#check-nachocode-fingerprint)이 `assetlinks.json`에 있는지 확인하세요.                                                                                                |
| 앱 링크는 동작하지만 자동완성이 제안되지 않음       | `relation`에 [`get_login_creds`](#asset-links-with-app-link)가 있는지 확인하세요.                                                                                                      |
| Google 확인 주소에 연결 정보가 표시되지 않음        | 파일이 리다이렉트 없이 `200`으로 응답하는지, `robots.txt`나 방화벽이 `/.well-known/` 경로를 막고 있지 않은지 확인하세요. 파일을 수정한 직후라면 반영될 때까지 시간이 걸릴 수 있습니다. |
| `www`가 있는 주소에서만 (또는 없는 주소에서만) 동작 | 두 도메인 모두 `assetlinks.json`을 제공하는지 확인하세요.                                                                                                                              |
| 저장된 계정이 있는데도 제안되지 않음                | 입력란에 [`autocomplete` 속성](#login-form)이 있는지, 계정을 저장한 서비스와 기기에서 선택한 자동완성 서비스가 같은지 확인하세요.                                                      |

:::tip Google 공식 문서
➡️ [**Set up credential sharing**](https://developers.google.com/identity/credential-sharing/set-up)
:::

---

:::tip 기술 지원
nachocode 팀은 여러분의 성공적인 프로젝트 구현을 위해 항상 도움을 준비하고 있습니다.  
**비밀번호 자동완성 설정에 어려움**이 있거나 **추가적인 기술적인 질문이나 피드백**이 있다면 언제든지 [**nachocode 지원팀**](mailto:support@nachocode.io)에 문의 해주세요.
:::
