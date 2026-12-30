---
sidebar_label: iOS 비밀번호 자동완성
pagination_label: iOS 비밀번호 자동완성 (Password AutoFill)
description: nachocode로 만든 iOS 앱의 로그인 화면에서 저장된 비밀번호를 자동완성하고, 로그인한 계정을 비밀번호 저장 창으로 저장하는 방법을 안내합니다. webcredentials 도메인 연결부터 SDK 호출까지 단계별로 설명합니다.
keywords:
  [
    비밀번호 자동완성,
    비밀번호 저장,
    암호 자동 완성,
    아이폰 비밀번호 자동완성,
    iOS 비밀번호 저장,
    웹뷰 비밀번호 자동완성,
    웹뷰 로그인,
    자동 로그인,
    iCloud 키체인,
    Password AutoFill,
    webcredentials,
    Web Credentials,
    apple-app-site-association,
    AASA,
    Associated Domains,
    savePassword,
    WKWebView,
    iOS,
  ]
image: /img/docs/thumbnails/SDK/authentication.png
---

# iOS 비밀번호 자동완성 (Password AutoFill) {#password-autofill}

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/SDK/authentication.png'/>

> 🚀 **추가된 버전 :** <BadgeWithVersion type="SDK" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#sdk-2-1-0" /> <BadgeWithVersion type="iOS" version="v2.1.0" link="/docs/releases/v2/release-v-2-1#ios-2-1-0" />  
> 🔔 **최신화 일자:** 2026-12-30

![iOS Only](https://img.shields.io/badge/iOS-Only-gray?logo=apple)

사용자가 로그인할 때마다 아이디와 비밀번호를 직접 입력하지 않도록,  
iOS 앱의 로그인 화면에서 **저장된 비밀번호를 자동완성**하고 **새 계정을 저장**하는 방법을 안내합니다.

---

## 비밀번호 자동완성 이해하기 {#understand-password-autofill}

### Safari에서는 되는데 앱에서는 왜 안 되나요? {#why-setup-needed}

Safari는 로그인에 성공하면 비밀번호를 저장할지 직접 묻고, 다음 로그인 때 자동으로 제안합니다. 하지만 **앱의 웹뷰는 다르게 동작**합니다.

- **자동완성** : iOS는 **도메인과 앱이 서로 연결된 경우에만** 해당 웹사이트의 비밀번호를 앱의 키보드 위에 바로 제안합니다.
- **저장** : 웹뷰에서는 로그인 폼을 제출해도 **비밀번호 저장 창이 자동으로 표시되지 않습니다.** 로그인에 성공했을 때 앱이 직접 요청해야 합니다.

따라서 **도메인 연결 설정**과 **SDK 호출**이 필요합니다. 설정을 마치면 사용자가 Safari에서 저장해 둔 비밀번호도 앱에서 사용할 수 있고, 앱에서 저장한 비밀번호도 Safari에서 사용할 수 있습니다.

---

### 동작 흐름 {#how-it-works}

1. 사용자가 앱에서 아이디와 비밀번호를 입력해 로그인합니다.
2. 로그인에 성공하면 웹페이지가 SDK의 [`savePassword()`](/docs/sdk/namespaces/authentication#save-password)를 호출합니다.
3. iOS가 도메인과 앱의 연결을 확인하고 **비밀번호 저장 창**을 표시합니다.
4. 다음 로그인부터 입력란을 누르면 키보드 위에 **저장된 계정이 제안**됩니다.

---

### 플랫폼별 동작 {#platforms}

|                 | iOS                                                                                                     | Android                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **저장**        | 로그인 성공 후 [`savePassword()`](/docs/sdk/namespaces/authentication#save-password)를 호출해야 합니다. | 기기의 자동완성 서비스(Google, 삼성 패스 등)가 직접 저장을 제안합니다.                     |
| **자동완성**    | 도메인과 앱이 연결되어 있으면 키보드 위에 제안합니다.                                                   | 도메인과 앱이 연결되어 있으면 자동완성 서비스가 제안합니다.                                |
| **필요한 작업** | 이 가이드의 전체 단계                                                                                   | 웹 서버에 `assetlinks.json` 배포 ([Android 가이드](/docs/guide/password-autofill/android)) |

---

### 구현 요건 {#requirements}

- **HTTPS로 서비스하는 자체 도메인**과 해당 웹 서버에 파일을 배포할 수 있는 권한
- **iOS 앱소스 2.1.0 이상**으로 빌드한 앱
- **nachocode Client SDK 2.1.0 이상** _(비밀번호 저장 창을 표시하는 경우)_

---

## 비밀번호 자동완성 설정하기 {#set-up-password-autofill}

### 1. 웹 서버에 AASA 파일 배포 {#publish-aasa}

로그인 페이지가 있는 도메인에 **apple-app-site-association**(**AASA**) 파일을 배포합니다.  
이 파일은 도메인의 소유자가 앱을 신뢰한다는 것을 iOS에 증명합니다.

아래 내용으로 파일을 만들어 `https://{도메인}/.well-known/apple-app-site-association` 경로로 제공하세요.

```json
{
  "webcredentials": {
    "apps": ["ABCDE12345.com.nachocode.myapp"]
  }
}
```

- `apps`
  - **개발자 팀 ID + 번들 ID** 조합으로, Apple에서 앱을 식별하는 문자열입니다. 여러 앱을 넣을 수 있습니다.
  - `ABCDE12345`는 Apple 개발자 계정의 팀 ID 예시이고, `com.nachocode.myapp`은 앱의 번들 ID 예시입니다.
  - **개발자 팀 ID**는 [**Apple Developer**](https://developer.apple.com/) - 멤버십 세부 사항에서 확인할 수 있습니다.
  - 앱의 **번들 ID**는 [**App Store Connect**](https://appstoreconnect.apple.com/) - 앱 정보에서 확인할 수 있습니다.

#### 이미 유니버셜 링크를 사용 중인 경우 {#aasa-with-universal-link}

[유니버셜 링크](../deep-link/universal-link)도 같은 파일을 사용합니다. 파일을 새로 만들지 말고, 기존 `applinks` 옆에 `webcredentials`를 추가하세요.

```json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "ABCDE12345.com.nachocode.myapp",
        "paths": ["/path1/*", "/path2/detail/*"]
      }
    ]
  },
  "webcredentials": {
    "apps": ["ABCDE12345.com.nachocode.myapp"]
  }
}
```

:::warning 주의사항

- 파일 이름에 **확장자를 붙이지 않고**, `Content-Type`은 `application/json`으로 제공합니다.
- **리다이렉트 없이** HTTPS로 바로 응답해야 합니다.
- `www.example.com`과 `example.com`은 **서로 다른 도메인**입니다. 로그인 페이지가 있는 도메인마다 각각 파일을 제공해야 합니다.

:::

---

### 2. nachocode 대시보드에서 도메인 추가 후 재빌드 {#set-nachocode-dashboard}

#### 2-1. [ [nachocode 대시보드 접속](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) ] → [ 앱 구성 ] → [ 개발자 설정 ] → [ iOS 네이티브 설정 ] → [ Web Credentials 설정 ] 열기 {#open-web-credentials}

#### 2-2. 로그인 페이지의 도메인을 추가하고 [ 저장하기 ] 버튼 클릭 {#add-domain}

![nachocode_dashboard_web_credentials](/img/docs/authentication/nachocode_dashboard_web_credentials.png)

- `https://`와 경로를 제외한 **도메인만** 입력합니다. (ex. `www.example.com`)
- 최대 20개까지 추가할 수 있습니다.
- 한글 도메인은 퓨니코드로 변환해서 입력합니다. (ex. `xn--3e0b707e.kr`)

:::info
**[ Universal Link 설정 ]** 과는 별개의 설정입니다.  
유니버셜 링크에 이미 등록한 도메인이라도 비밀번호 자동완성에 사용하려면 이곳에 추가해야 합니다.
:::

#### 2-3. [ 앱 빌드 ] → [ iOS 앱 빌드 ] → [ 새 버전 만들기 ] 버튼을 클릭하여 빌드 {#rebuild}

![nachocode_build_ios_new_version](/img/docs/apple/nachocode_build_ios_new_version.png)

:::warning
도메인을 추가하거나 삭제한 내용은 **새로 빌드한 버전의 앱부터** 적용됩니다.  
앱에 필요한 **Associated Domains** 권한은 빌드할 때 자동으로 추가됩니다.
:::

---

### 3. 로그인 폼에 `autocomplete` 속성 추가 {#login-form}

iOS와 Android가 아이디와 비밀번호 입력란을 정확히 구분하도록 `autocomplete` 속성을 지정합니다.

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

:::tip Apple 공식 문서
아이디와 비밀번호를 서로 다른 화면에서 입력받는 경우에도 각 입력란에 속성을 지정하면 자동완성이 동작합니다.  
자세한 내용은 [Apple 공식 문서](https://developer.apple.com/documentation/security/enabling-password-autofill-on-an-html-input-element)를 참고하세요.
:::

---

### 4. 로그인 성공 후 비밀번호 저장 요청 {#save-password}

로그인에 **성공한 직후** [`Nachocode.authentication.savePassword()`](/docs/sdk/namespaces/authentication#save-password)를 한 번 호출합니다.

```javascript
document
  .getElementById('login-form')
  .addEventListener('submit', async event => {
    event.preventDefault();

    const form = new FormData(event.target);
    const username = form.get('username');
    const password = form.get('password');

    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      alert('아이디 또는 비밀번호를 확인해 주세요.');
      return;
    }

    // iOS 앱에서만 호출합니다. 저장 창은 iOS가 표시하므로 결과를 기다리지 않습니다.
    if (Nachocode.env.isApp() && Nachocode.device.isIOS()) {
      Nachocode.authentication.savePassword({ username, password });
    }

    location.href = '/';
  });
```

- 현재 페이지의 도메인(`location.hostname`)으로 저장됩니다. 다른 도메인으로 저장하려면 `domain`을 지정하세요.
- 이미 같은 비밀번호가 저장되어 있으면 저장 창이 표시되지 않습니다. 비밀번호가 바뀌었다면 업데이트를 제안합니다.

:::warning 로그인 결과를 확인한 뒤에 호출하세요
로그인에 실패했을 때도 호출하면 **잘못된 비밀번호가 저장**될 수 있습니다.
:::

---

## 적용 확인하기 {#check}

1. **AASA 파일 확인** : 브라우저에서 아래 두 주소를 열어 `webcredentials`가 보이는지 확인합니다. iOS는 웹 서버에서 직접 받지 않고 **Apple CDN**에 저장된 파일을 사용하므로, 두 번째 주소에도 반영되어 있어야 합니다.

   ```text
   https://www.example.com/.well-known/apple-app-site-association
   https://app-site-association.cdn-apple.com/a/v1/www.example.com
   ```

2. **앱 재설치** : 새로 빌드한 앱을 삭제한 뒤 다시 설치합니다. iOS는 앱을 설치할 때 도메인 연결을 확인합니다.
3. **저장 확인** : 앱에서 로그인하고 비밀번호 저장 창이 표시되는지 확인합니다.
4. **자동완성 확인** : 로그아웃한 뒤 입력란을 눌러 키보드 위에 저장한 계정이 제안되는지 확인합니다.

:::tip 참고
AASA 파일을 수정하면 Apple CDN에 반영될 때까지 **최대 24시간**이 걸릴 수 있습니다.
:::

---

## 문제 해결 {#troubleshooting}

`savePassword()`의 결과를 출력하면 원인을 찾는 데 도움이 됩니다. **비밀번호는 출력하지 않도록 주의**하세요.

```javascript
const result = await Nachocode.authentication.savePassword({
  username,
  password,
});
console.log(result.status, result.errorCode, result.message);
```

| 증상                                                | 확인할 내용                                                                                                                                                                                                |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 저장 창이 표시되지 않고 `statusCode`가 `500`        | 도메인과 앱이 연결되지 않았습니다. [AASA 파일](#publish-aasa)의 팀 ID·번들 ID, [대시보드에 추가한 도메인](#set-nachocode-dashboard), 재빌드 여부를 확인하세요.                                             |
| 결과는 성공인데 저장 창이 표시되지 않음             | 이미 같은 비밀번호가 저장되어 있는지 확인하세요.                                                                                                                                                           |
| `errorCode`가 `ERR-NS-IPW-03`                       | 앱소스 버전이 2.1.0 미만입니다. 새 버전의 앱을 빌드하세요.                                                                                                                                                 |
| `errorCode`가 `ERR-NS-IPW-07`                       | `domain`에 프로토콜이나 경로가 들어 있는지 확인하세요. `localhost`처럼 점(`.`)이 없는 주소는 사용할 수 없습니다.                                                                                           |
| 저장은 되지만 자동완성이 제안되지 않음              | 로그인 페이지의 도메인이 저장한 도메인과 같은지, 입력란에 [`autocomplete` 속성](#login-form)이 있는지 확인하세요. 기기의 **[ 설정 > 일반 > 자동 완성 및 암호 ]** 에서 자동완성이 켜져 있는지도 확인하세요. |
| `www`가 있는 주소에서만 (또는 없는 주소에서만) 동작 | `www.example.com`과 `example.com`을 각각 대시보드에 추가하고, 두 도메인 모두 AASA 파일을 제공하세요.                                                                                                       |

`savePassword()`의 전체 에러 코드는 [인증 네임스페이스 문서](/docs/sdk/namespaces/authentication#save-password-error-codes)에서 확인할 수 있습니다.

:::tip AASA 공식 문서
➡️ [Apple Developer Documentation - **Supporting associated domains**](https://developer.apple.com/documentation/xcode/supporting-associated-domains)
:::

---

:::tip 기술 지원
nachocode 팀은 여러분의 성공적인 프로젝트 구현을 위해 항상 도움을 준비하고 있습니다.  
**비밀번호 자동완성 설정에 어려움**이 있거나 **추가적인 기술적인 질문이나 피드백**이 있다면 언제든지 [**nachocode 지원팀**](mailto:support@nachocode.io)에 문의 해주세요.
:::
