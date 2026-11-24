---
sidebar_label: 나쵸 링크 (nachocode.link)
pagination_label: 나쵸 링크 (nachocode.link)
description: nachocode에서 제공하는 적응형 통합 딥링크 서비스, 나쵸 링크 (nachocode.link)의 개념과 개설 신청 방법, 사용 방법을 안내합니다. targeturl로 특정 페이지 열기, lang, country 파라미터, 웹사이트용 앱 열기 위젯, 실제 고객 활용 사례도 함께 소개합니다.
keywords:
  [
    딥링크,
    딥 링크,
    딥 링크 구현,
    원링크,
    원 링크,
    동적 링크,
    동적 링크 중단,
    Firebase Dynamic Link 대체,
    유니버셜 링크,
    앱 설치 유도,
    앱 링크,
    앱 스킴,
    URI 스킴,
    앱 열기 위젯,
    앱에서 보기,
    개설 신청,
    QR 코드,
    Deep Link,
    One Link,
    Universal Link,
    App Links,
    App Scheme,
    URI Scheme,
    나쵸링크,
    nacho Link,
    nachocode link,
  ]
image: /img/docs/deep-link/deep-link_thumbnail.png
---

# 나쵸 링크 (nachocode.link) {#nachocode-link}

import { BadgeWithVersion } from '@site/src/components/svg/badge-with-version';
import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';
import { VideoPlayer } from '@site/src/components/common/video/video-player';

<ThumbnailImage src='/img/docs/deep-link/deep-link_thumbnail.png'/>

> 🚀 **추가된 버전:** <BadgeWithVersion type="Android" version="v1.6.2" link="/docs/releases/v1/app-source/android/release-v-1-6-2" /> <BadgeWithVersion type="iOS" version="v1.6.2" link="/docs/releases/v1/app-source/ios/release-v-1-6-2" />  
> 🔔 **최신화 일자:** 2026-11-24

![Android](https://img.shields.io/badge/Android-gray?logo=android)
![iOS](https://img.shields.io/badge/iOS-gray?logo=apple)
![Web](/img/docs/chrome-badge.svg)

## 나쵸 링크 이해하기 {#understand-nachocode-link}

**나쵸 링크** (**nachocode.link**)는 [**nachocode 플랫폼**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)이 제공하는 **통합 딥링크 서비스**입니다. **링크 하나로 앱을 열거나, 앱이 없으면 스토어로 보내고, PC에서는 QR 코드로 스마트폰까지 이어 줍니다.**

<VideoPlayer
  src='/video/nacholink-intro.mp4'
  poster='/img/docs/video/nacholink-intro_poster.jpg'
  title='나쵸 링크 소개 영상'
  caption='앱 링크, 하나면 됩니다. 나쵸 링크 소개 영상 (35초)'
/>

나쵸 링크 서비스를 사용하면 전용 딥링크 도메인인 [**nachocode.link**](https://nachocode.link)를 활용하여 **딥링크를 더욱 쉽게 관리**할 수 있습니다. **별도의 도메인 구축이나 복잡한 설정 없이도, 하나의 URL로 Android, iOS, PC 모든 플랫폼에서 앱 실행, 스토어 이동, 웹 열람 등을 한 번에 처리할 수 있습니다.**

나쵸 링크는 자체적으로 **접속한 사용자의 기기의 플랫폼을 판별**하고 각 플랫폼에 어울리는 적응형 페이지를 제공합니다. 개발자는 추가적인 개발이나 관리할 필요 없이 **단일 링크**로 **편리하게 크로스 플랫폼 딥링크를 운영**할 수 있습니다.

:::info 서비스 소개와 개설 신청
나쵸 링크 소개 페이지 [**nachocode.link**](https://nachocode.link)에서 동작 방식과 활용 예를 확인하고, [**개설 신청**](https://nachocode.link/apply) 페이지에서 바로 신청할 수 있습니다. **앱이 아직 없어도, 플랜에 관계없이 신청할 수 있으며** [**비즈니스 플랜 이상의 고객사**](https://nachocode.io/pricing/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에 우선 제공됩니다.
:::

:::tip
나쵸 링크는 2025년 6월 말 업데이트된 nachocode 앱소스 v1.6.2에서 [**앱 링크** (**App Link**)](./app-link), [**유니버설 링크** (**Universal Link**)](./universal-link) 동작 방식 개선과 함께 최초 구현되었습니다. 2025년 8월 25일 [**Firebase Dynamic Link가 종료됨**](https://firebase.google.com/support/dynamic-links-faq)에 대비하여 nachocode 팀이 직접 개발한 솔루션입니다. 2026년 11월에는 소개 페이지와 [**개설 신청**](#set-up-nachocode-link), 웹사이트에 붙이는 [**앱 열기 위젯**](#nachocode-link-widget)이 공개되었습니다.
:::

---

### nachocode.link란? {#what-is-nachocode-link}

**nachocode.link**는 nachocode가 제공하는 공식 딥링크 도메인으로, **각 앱별로 고유한 서브도메인**을 통해 동작합니다.

```scheme
https://{서비스명}.nachocode.link
```

나쵸 링크 도메인은 위와 같은 형식을 가집니다. 이 도메인으로 시작하는 링크는 nachocode가 관리하는 서버와 페이지를 거쳐 **사용자를 접속한 기기에 대응되는 올바른 경로로 안내**합니다.

:::warning 유의 사항
`nachocode.link` 도메인은 nachocode에서 관리하는 공용 도메인이므로 **해당 도메인의 SSL 인증서나 DNS 설정 등을 변경할 수 없습니다.** 독자 도메인 연결(커스텀 도메인)은 추후 제공될 예정이며, 그 전에 독자 도메인을 쓰려면 직접 딥링크를 구현해야 합니다. **현 시점에선 제공되는 서브도메인을 사용하는 것이 가장 쉽고 빠른 방법**입니다.
:::

---

### 나쵸 링크의 주요 특징 {#nachocode-link-features}

```scheme
https://{서비스명}.nachocode.link
```

나쵸 링크 (nachocode.link)는 **모든 플랫폼에서 호환되는 크로스플랫폼 딥링크입니다**. 같은 링크라도 **누른 기기와 앱 설치 여부에 따라** 알맞은 곳으로 이동합니다.

| 상황                 | 동작                                                                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **앱이 설치된 경우** | 브라우저를 거치지 않고 앱의 해당 화면이 바로 열립니다. iOS는 [유니버설 링크](./universal-link), Android는 [앱 링크](./app-link)로 동작합니다. |
| **앱이 없는 경우**   | iOS는 App Store, Android는 Play 스토어의 앱 상세 페이지로 이동합니다. App Store는 [국가별](#query-parameters)로 보낼 수 있습니다.             |
| **PC로 접속한 경우** | 앱 소개와 미리보기, 스마트폰으로 찍을 수 있는 **QR 코드**를 보여 줍니다. QR 코드를 찍으면 스마트폰에서 같은 흐름이 이어집니다.                |

각 플랫폼의 설정은 nachocode 앱 빌더의 시스템에서 미리 구성되며, 다음 기능을 기본으로 제공합니다.

- **인증 파일 자동 생성과 호스팅**: 유니버설 링크·앱 링크에 필요한 `apple-app-site-association`, `assetlinks.json`을 nachocode가 만들고 호스팅합니다.
- **특정 페이지 열기**: 링크에 [`targeturl`](#open-app-specific-page)을 붙이면 앱이 그 페이지를 엽니다.
- **앱에서 열 수 있는 도메인 제한**: `targeturl`로 앱에서 열 수 있는 도메인을 [허용 도메인](#allowed-domains)으로 제한합니다.
- **다국어 안내 페이지와 국가별 App Store**: [`lang`, `country`](#query-parameters) 파라미터로 안내 페이지의 언어와 보낼 App Store 국가를 정합니다.
- **전용 주소와 인증서**: `{서비스명}.nachocode.link` 주소와 SSL 인증서를 nachocode가 제공합니다.
- **웹사이트용 앱 열기 위젯**: 웹사이트에 코드 한 줄로 "앱에서 보기" 팝업이나 배너를 붙일 수 있습니다. ([앱 열기 위젯](#nachocode-link-widget))

---

<hr style={{borderBottom:"1px solid #dbdbdb"}} />

#### **PC** {#nachocode-link-feature-pc}

<div style={{"textAlign":"center"}}>
  <img alt="nachocode-link-PC" src="/img/docs/deep-link/nachocode-link_PC.png" style={{maxHeight:"600px", border:"1px solid #dbdbdb"}} />
</div>

---

- **PC 전용 랜딩 페이지** 제공
- 모바일에서 편하게 열 수 있도록 **QR 코드** 제공
- **앱에 대한 간략한 소개** (이름, 아이콘, 설명 등)도 포함되어 있어 앱 홍보 페이지로 활용 가능
- 해당 앱의 **Play Store / App Store 다운로드 버튼**도 함께 제공
- `targeturl`로 지정된 **웹 페이지의 미리보기** 제공 (QR 코드를 찍으면 스마트폰에서 같은 페이지를 앱으로 엽니다)

---

<hr style={{borderBottom:"1px solid #dbdbdb"}} />

#### **Android** {#nachocode-link-feature-android}

<div style={{"textAlign":"center"}}>
  <img alt="nachocode-link-Android" src="/img/docs/deep-link/nachocode-link_Android.png" style={{maxHeight:"600px", border:"1px solid #dbdbdb"}} />
</div>

---

- 나쵸 링크 도메인을 통해 [**앱 링크** (**App Link**)](./app-link)가 동작하도록 구현
- **`/.well-known/assetlinks.json`** 경로에 **디지털 에셋 링크** JSON 파일 호스팅
- 앱 링크가 지원되는 디바이스에서는 앱이 설치되어 있을 경우 **브라우저를 경유하지 않고 바로 앱을 실행**
- 페이지 내부에서는 [**인텐트 스킴** (**Intent Scheme**)](./intent-scheme)을 활용하여 앱을 열거나 스토어 상세페이지를 여는 스크립트 실행
- **Android 사용자**가 앱 미설치 상태로 링크를 누르면 **Google Play 스토어**의 해당 앱 상세 페이지로 이동

:::note
앱 링크로 앱을 바로 열려면 **Play 앱 서명 키의 SHA-256 인증서 지문**이 필요합니다. 개설 신청 시 함께 입력해 주세요. ([개설 신청서 작성](#set-requirements-ready))
:::

---

<hr style={{borderBottom:"1px solid #dbdbdb"}} />

#### **iOS** {#nachocode-link-feature-ios}

<div style={{"textAlign":"center"}}>
  <img alt="nachocode-link-iOS" src="/img/docs/deep-link/nachocode-link_iOS.png" style={{maxHeight:"600px", border:"1px solid #dbdbdb"}} />
</div>

---

- iOS 기기에서는 [**유니버설 링크** (**Universal Link**)](./universal-link)로 동작하여 앱을 열도록 구현
- **`/.well-known/apple-app-site-association`** 경로에 Apple 앱 사이트 연관 파일 호스팅
- 유니버셜 링크가 지원되는 디바이스에서는 앱이 설치되어 있을 경우 **브라우저를 경유하지 않고 바로 앱을 실행**
- 유니버셜 링크가 동작할 수 없는 상황을 대비하여 [**루트 경로와 오픈 경로**](#root-open-difference)에서의 동작 차이 구현
- 내부 페이지에서는 [**앱 URI 스킴** (**URI Scheme**)](./uri-scheme)을 활용하여 앱을 여는 스크립트 실행
- **iOS 사용자**는 앱 미설치 상태로 링크를 누르면 **Apple 앱 스토어**의 앱 상세 페이지로 이동

---

#### 루트 경로와 오픈 경로 {#root-open-difference}

나쵸 링크는 목적에 따라 고를 수 있는 두 가지 경로를 제공합니다. 앱이 설치된 기기에서 링크를 **눌러서** 열면 유니버셜 링크·앱 링크가 동작하므로 **두 경로 모두 앱이 바로 열립니다.** 두 경로의 차이는 링크가 **웹 페이지로 열렸을 때** 나타납니다.

| 경로                    | 우선하는 것 | 웹 페이지로 열렸을 때 (iOS)                                                                                                | 쓰기 좋은 곳                                           |
| ----------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| **`/`** (루트 경로)     | 앱 설치     | **App Store의 앱 설치 페이지로 바로 이동**합니다.                                                                          | 마케팅 캠페인, SNS 프로필, 광고, 매장 QR 코드          |
| **`/open`** (오픈 경로) | 앱 열기     | 앱의 **URI 스킴으로 앱 열기**를 먼저 시도하고, 앱이 없으면 **App Store로 이동하는 버튼이 있는 안내 페이지**를 보여 줍니다. | 문자·알림톡·이메일 등 기존 앱 사용자에게 보내는 메시지 |

```plain
https://{서비스명}.nachocode.link       → 루트 경로: 앱 설치 우선
https://{서비스명}.nachocode.link/open  → 오픈 경로: 앱 열기 우선
```

:::warning Safari 주소창에 직접 입력하면 앱이 열리지 않아요
iOS 정책상 **Safari 주소창에 링크를 직접 입력**하거나 **같은 도메인 안에서 이동**한 경우에는 유니버셜 링크가 동작하지 않고 웹 페이지로 열립니다. 이때 위 표의 동작이 적용됩니다.

- `/open`에서 앱이 설치되지 않은 경우, iOS에서 "유효하지 않은 URL입니다"라는 팝업이 뜰 수 있습니다. 팝업을 닫은 뒤 안내 페이지의 버튼으로 App Store에서 앱을 설치할 수 있습니다.
- 유니버셜 링크를 테스트하려면 링크를 **메모 앱에 붙여 넣고 길게 누르세요.** 연결이 정상이라면 메뉴에 앱으로 여는 항목이 나타납니다.

:::

---

#### 나쵸 링크의 장점 {#nachocode-link-advantages}

나쵸 링크 (nachocode.link) 서비스를 이용하면 **개발 및 설정 부담을 크게 줄일 수 있습니다.**

- **범용성**
  - 하나의 링크를 모든 채널(문자 메시지, 알림톡, 이메일, 웹 배너, SNS 프로필, 광고, 매장 QR 코드, 블로그 등)에 공유해도, 사용자의 디바이스에 맞춰 동작하므로 일일이 플랫폼별 링크를 나눌 필요가 없습니다.
- **미설치 대응**
  - 앱이 없는 사용자는 자동으로 스토어의 앱 상세 페이지로 안내되므로 이탈을 최소화하고, 자연스럽게 앱 설치를 유도할 수 있습니다.
- **도메인/인증 불필요**
  - 개발자가 직접 Apple Associated Domain이나 Android Asset Links 설정을 하지 않아도, `nachocode.link` 도메인으로 이러한 딥링크를 구현해줍니다. 즉 **노코드에 가깝게** 강력한 딥링크 기능을 활용할 수 있습니다.

| 항목                    | 직접 구현                               | 나쵸 링크               |
| ----------------------- | --------------------------------------- | ----------------------- |
| 도메인과 인증서         | 직접 구매하고 매년 갱신                 | 제공                    |
| 인증 파일               | 직접 작성하고 호스팅                    | 자동 생성               |
| 기기 판별과 스토어 이동 | 직접 개발하고 OS 업데이트마다 다시 확인 | 자동                    |
| PC 방문자 안내          | 안내 페이지를 따로 제작                 | QR 코드와 미리보기 제공 |
| 링크 설정 변경          | 코드 수정 후 재배포                     | 앱 재빌드 없이 적용     |

---

## 나쵸 링크 설정하기 {#set-up-nachocode-link}

나쵸 링크는 [**nachocode.link/apply**](https://nachocode.link/apply)의 **개설 신청서**로 신청합니다. 신청서를 보내면 nachocode 담당자가 확인한 뒤 전용 주소와 인증 파일을 설정해 드립니다.

:::info 공지
**앱이 아직 없어도, 플랜에 관계없이 신청할 수 있습니다.** 나쵸 링크는 [**비즈니스 플랜 이상의 고객사**](https://nachocode.io/pricing/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에게 우선 제공됩니다.
:::

### 개설 신청서 작성 {#set-requirements-ready}

신청서에서는 아래 정보를 입력합니다. **필수** 항목 외에는 비워 두어도 되며, 아직 출시 전이라면 스토어 정보는 출시 후 담당자가 요청드립니다.

:::tip 미리 준비하면 빨라요

- 앱으로 만든 **웹사이트 주소**
- **nachocode 앱 대시보드 주소** (대시보드에서 앱을 연 뒤 브라우저 주소창의 주소)
- Play 스토어에 출시했다면 **Play 앱 서명 키의 SHA-256 인증서 지문**

:::

1. **앱 주소**

   - **웹사이트 주소** (필수): 앱과 연결할 웹사이트 주소입니다.
   - **nachocode 앱 대시보드 주소**: 입력하면 앱 정보를 불러와 아래 항목을 자동으로 채웁니다. 채워진 값은 고칠 수 있습니다.

2. **담당자 정보**

   - **이름, 연락처, 이메일** (필수): 접수와 승인 안내는 이메일로 보내 드립니다.
   - **회사·브랜드명**, **nachocode 계정 이메일** (가입 전이라면 비워 둡니다)

3. **링크 설정**

   - **앱(서비스) 이름** (필수): 안내 페이지, 브라우저 탭, 링크 미리보기에 표시됩니다.

   :::note 예시
   케이타운포유 - Ktown4u
   :::

   - **원하는 주소** (필수): `https://{서비스명}.nachocode.link`의 `{서비스명}`입니다. 영어 소문자, 숫자, 하이픈(`-`)만 쓸 수 있고 **정한 뒤에는 바꿀 수 없습니다.**

   :::note 예시
   ktown4u → [https://ktown4u.nachocode.link](https://ktown4u.nachocode.link)
   :::

   - **안내 페이지 기본 언어**: 한국어, English, 日本語, 中文 중에서 고릅니다.
   - **앱 소개 문구** (최대 500자): PC 안내 페이지와 메신저 링크 미리보기에 표시됩니다.

   :::note 예시
   전 세계 K-POP 팬들을 위한 최강 덕질 성지! 찾고 싶은 모든 K-POP 상품을 한 번에 GET!
   :::

4. **스토어** (출시 전이라면 비워 둡니다)

   - **App Store 주소**와 **App Store 출시 국가**: 선택한 출시 국가의 App Store로만 보냅니다.
   - **Play 스토어 주소**
   - **Play 앱 서명 키 SHA-256 지문** (Play 스토어 주소를 넣었다면 필수): Android에서 앱을 바로 열기 위해 필요합니다.

   :::info SHA-256 지문 찾는 방법
   **Google Play Console** > **설정** → **앱 무결성** > **앱 서명** 탭 > **앱 서명 키 인증서**의 **SHA-256 인증서 지문**을 복사합니다. **업로드 키가 아닌 앱 서명 키**의 지문이어야 하며, 콜론(`:`)으로 구분된 32쌍의 값입니다.
   :::

5. **이미지** (넣지 않으면 nachocode 기본 이미지가 쓰입니다)

   - **파비콘**: PNG, ICO, JPG, WEBP / 최대 1MB / 512 x 512px 정사각형 권장

   :::note 예시
   <img
   alt="favicon.ico"
   src="/img/docs/deep-link/client-ktown4u/ktown4u_favicon.ico"
   style={{width: '64px'}}/>
   :::

   - **공유 이미지** (Open Graph 이미지): PNG, JPG, WEBP / 최대 5MB / 1200 x 630px 권장

   :::note 예시
   ![Graphic Image](/img/docs/deep-link/client-ktown4u/ktown4u_graphic_image.png)
   :::

6. **더 알려 주실 것**

   - **앱에서 여는 다른 도메인**: 웹사이트 주소 외에 `targeturl`로 앱에서 열 도메인을 한 줄에 하나씩 적습니다. (ex. `event.myshop.com`) ([허용 도메인](#allowed-domains))
   - **요청 사항**

7. **개인정보 수집·이용 동의** (필수)

---

### 개설 절차 {#set-nachocode-dashboard}

:::warning 공지
나쵸 링크 설정 기능은 아직 nachocode 대시보드에서 제공되고 있지 않습니다.  
개설 신청을 받으면 [**nachocode 지원팀**](mailto:support@nachocode.io)이 아래의 설정들을 대행하여 세팅해드리고 있습니다.
:::

개설 신청 후에는 아래 순서로 진행됩니다.

1. **접수**: 신청서에 적은 이메일로 접수 안내를 보내 드립니다.
2. **확인**: 담당자가 계정, 앱, 원하는 주소를 확인합니다.
3. **승인**: 나쵸 링크 설정이 만들어지고, 승인 안내 메일을 보내 드립니다.
4. **앱 업데이트**: 나쵸 링크 주소가 앱에 추가되도록 **앱을 다시 빌드해 스토어에 출시**합니다.
5. **사용**: 출시가 확인되면 나쵸 링크를 사용할 수 있습니다.

승인 과정에서 nachocode가 설정하는 항목은 다음과 같습니다.

- **나쵸 링크 서브도메인 발급**
  - 신청서의 원하는 주소로 앱 프로젝트의 고유한 서브도메인을 지정합니다.
- **스토어 정보 등록**
  - 해당 도메인과 연결된 앱의 **Play 스토어 패키지명**과 **App Store ID**, 출시 국가를 등록합니다.
  - 앱 미설치 시 사용자를 스토어로 보낼 때 활용됩니다.
- **iOS 연관 도메인 설정**
  - `{서비스명}.nachocode.link` 도메인은 승인 후 **자동으로 Apple 연관 도메인**(Associated Domain)에 포함되도록 앱이 빌드됩니다.
  - nachocode가 AASA 파일도 관리하므로 신경쓰지 않아도 되며, 개발자는 별도 세팅 없이 [**유니버셜 링크** (**Universal Link**)](./universal-link) 기능을 사용할 수 있습니다.
- **Android 도메인 인증**
  - 마찬가지로 `{서비스명}.nachocode.link`에 대한 `assetlinks.json`도 nachocode가 제공하므로, 개발자는 별도 세팅 없이 [**앱링크** (**App Links**)](./app-link) 기능을 사용할 수 있습니다.

설정을 마친 후, 나쵸 링크 배포가 완료되면, **나쵸 링크 URL을 홍보나 링크 공유 시 그대로 사용**하면 됩니다. 링크 하나만 전달하면, **설치 여부와 관계없이** Android 사용자는 앱 또는 Play 스토어로, iOS 사용자는 앱 또는 App Store로, PC 사용자는 QR 코드 안내 페이지로 적절히 이동하게 됩니다.

---

## 나쵸 링크 활용하기 {#nachocode-link-usage}

### 나쵸 링크로 특정 페이지 열기 {#open-app-specific-page}

나쵸 링크 (nachocode.link)에서는 `targeturl` 쿼리 파라미터를 활용하여 앱을 열 때 곧바로 특정 페이지를 로드하도록 지정 할 수 있습니다.

```html
<a
  href="https://{서비스명}.nachocode.link/open?targeturl=https%3A%2F%2Fmyshop.com%2Fevent%3Fid%3D10"
>
  앱에서 보기
</a>
```

:::info 링크를 클릭하면

1. 앱이 설치된 경우 → 앱 실행 후 `targeturl` 페이지 열기
2. 앱이 미설치된 경우 → 스토어의 앱 상세 페이지 열기
3. PC에서 연 경우 → `targeturl` 페이지 미리보기와 QR 코드 표시

:::

나쵸 링크 클릭 시 앱이 설치되어 있다면 브라우저를 거치지 않고 앱이 즉시 실행되며, `targeturl`에 지정된 URL을 로드합니다.

:::warning **주의**
`targeturl`에 사용하는 URL 값은 반드시 **URI 인코딩**된 형태로 넣어야 합니다. 인코딩하지 않으면 타겟 URL의 `&` 뒤에 있는 파라미터가 나쵸 링크의 파라미터로 해석되어 잘립니다.

예를 들어 `https://myshop.com/event?id=10`을 타겟 URL로 지정하려면 `https%3A%2F%2Fmyshop.com%2Fevent%3Fid%3D10` 처럼 인코딩해야 합니다.

```javascript
const targetUrl = 'https://myshop.com/event?id=10';
const link = `https://{서비스명}.nachocode.link/open?targeturl=${encodeURIComponent(targetUrl)}`;
```

:::

---

#### 허용 도메인 {#allowed-domains}

`targeturl`로 앱에서 열 수 있는 페이지는 **허용 도메인**으로 제한됩니다. 허용 도메인이 아닌 주소는 앱에서 열리지 않습니다.

- 앱으로 만든 **웹사이트 주소의 도메인은 자동으로 허용**됩니다.
- 다른 도메인(ex. `event.myshop.com`)을 앱에서 열려면 개설 신청서의 **앱에서 여는 다른 도메인**에 적거나, 개설 후에는 [**nachocode 지원팀**](mailto:support@nachocode.io)에 추가를 요청해 주세요.

---

### 언어와 국가 지정하기 {#query-parameters}

나쵸 링크는 `lang`, `country` 쿼리 파라미터로 **안내 페이지의 언어**와 **보낼 App Store의 국가**를 정할 수 있습니다. 해외 사용자에게 링크를 보낼 때 유용합니다.

| 파라미터    | 값                                 | 설명                                                                                                                                                   |
| ----------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `lang`      | `ko`, `en`, `jp`, `cn`             | 안내 페이지의 언어. 나쵸 링크에 등록된 언어만 적용되며, 없거나 등록되지 않은 값이면 기본 언어로 표시합니다.                                            |
| `country`   | 두 자리 국가 코드 (ex. `jp`, `us`) | 보낼 App Store의 국가. 등록된 출시 국가일 때만 적용됩니다. 없으면 브라우저의 언어 설정으로 감지하고, 감지하지 못하면 기본 국가의 App Store로 보냅니다. |
| `targeturl` | **URI 인코딩**된 URL               | 앱에서 열 페이지. [허용 도메인](#allowed-domains)만 받습니다.                                                                                          |

```scheme
https://{서비스명}.nachocode.link/open?lang=jp&country=jp&targeturl=https%3A%2F%2Fmyshop.com%2Fevent%3Fid%3D10
```

:::warning 파라미터 순서
`lang`과 `country`는 항상 `targeturl` **앞에** 둡니다. 두 값은 나쵸 링크 안내 페이지에서만 쓰이며 앱으로 전달되지 않습니다.
:::

---

### 웹사이트에 앱 열기 위젯 붙이기 {#nachocode-link-widget}

**앱 열기 위젯**은 웹사이트에 코드 한 줄을 붙여, 모바일 방문자에게 **"앱에서 보기" 팝업이나 배너**를 보여 주는 기능입니다. 방문자가 위젯을 누르면 보고 있던 페이지를 앱에서 열고, 앱이 없으면 스토어로 안내합니다.

[**nachocode.link/widget**](https://nachocode.link/widget)의 위젯 빌더에서 아래 순서로 만듭니다.

1. **위젯 종류**: **팝업형**(가운데 또는 아래에 크게)과 **배너형**(페이지 위나 아래에 한 줄로) 중에서 고릅니다.
2. **나쵸 링크**: 나쵸 링크 주소를 입력하면 앱 이름과 아이콘이 자동으로 채워집니다.
3. **문구**: 제목, 설명, 버튼 문구, 닫기 문구를 정합니다. 비워 두면 선택한 언어(한국어, English, 日本語, 中文, 페이지 언어 따라가기)의 기본 문구가 쓰입니다.
4. **모양**: 팝업 모양(가운데 카드, 아래에서 올라오는 시트, 어두운 전체 화면) 또는 배너 위치, 밝은·어두운 바탕, 버튼 색, 글꼴을 고릅니다.
5. **동작 설정**
   - **누르면 열 화면**: 보고 있던 페이지 / 앱 첫 화면
   - **보여 줄 기기**: 모바일만 / PC도
   - **처음 표시할 시점**: 바로, 1초 뒤, 3초 뒤, 5초 뒤, 10초 뒤
   - **닫은 후 숨길 기간**: 현재 페이지에서만, 하루, 3일, 7일, 30일
6. **코드 붙여 넣기**: **코드 복사** 버튼으로 복사한 `<script>` 태그를 웹사이트의 **모든 페이지의 `</body>` 바로 앞**에 붙여 넣습니다.

:::info "보고 있던 페이지"를 열면
위젯은 방문자가 보던 페이지 주소를 `targeturl`로 담아 나쵸 링크의 `/open` 경로로 보냅니다. 따라서 [허용 도메인](#allowed-domains)에 포함된 페이지만 앱에서 열립니다.
:::

:::warning 붙여 넣기 전에 확인하세요

- 위젯은 **nachocode 앱의 웹뷰 안에서는 표시되지 않습니다.** 이미 앱으로 보고 있는 사용자에게는 나타나지 않습니다.
- 방문자가 위젯을 닫으면 설정한 기간 동안 다시 나타나지 않습니다. 테스트 중에 다시 보려면 브라우저 콘솔에서 `NachoLinkWidget.reset()`을 실행하세요.
- 웹사이트에 콘텐츠 보안 정책(CSP)이 있다면 `script-src`에 `https://cdn.nachocode.io`를 추가해야 합니다.

:::

---

### 이런 곳에 활용하세요 {#nachocode-link-use-cases}

| 채널                          | 추천 링크                                            | 활용 예                                                           |
| ----------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------- |
| **문자 메시지·알림톡·이메일** | `https://{서비스명}.nachocode.link/open?targeturl=…` | 이벤트·주문 페이지를 앱에서 바로 열기                             |
| **SNS 프로필·광고 배너**      | `https://{서비스명}.nachocode.link`                  | 프로필 링크 하나로 Android·iOS 사용자 모두에게 앱 설치 유도       |
| **매장·인쇄물 QR 코드**       | `https://{서비스명}.nachocode.link`                  | 포스터, 영수증, 패키지에 QR 코드 하나만 인쇄                      |
| **웹사이트**                  | [앱 열기 위젯](#nachocode-link-widget)               | 웹 방문자에게 "앱에서 보기" 팝업이나 배너를 보여 주고 앱으로 전환 |

---

### 나쵸 링크 고객 활용 사례 (Ktown4u) {#nachocode-link-client-ktown4u}

나쵸 링크 (nachocode.link)의 실제 활용 예로, **Ktown4u** 앱 사례를 들 수 있습니다.

![Ktown4u Case](/img/docs/deep-link/client-ktown4u/ktown4u_case.png)

**Ktown4u는 nachocode로 개발된 앱 서비스**로, 자사의 앱 전환 링크로 [**https://ktown4u.nachocode.link**](https://ktown4u.nachocode.link)를 사용했습니다.

---

<div class="underlined-subtitle">“하나의 URL로 관리할 수 있어 아주 편리합니다.”</div>

기존에는 Android와 iOS 안내를 별도로 만들어 **“플레이스토어에서 설치하기 / 앱스토어에서 설치하기”** 식으로 나눴다면, 나쵸링크 도입 후에는 **단 하나의 URL**만으로 모든 사용자에게 안내가 가능해졌습니다.

그 결과 **마케팅 캠페인**에서 링크 관리가 단순해지고, 클릭한 사용자도 **기기 구분 없이 동일한 URL**로 앱을 설치하거나 열 수 있어 편의성이 향상되었습니다.

---

<div class="underlined-subtitle">“유니버셜 링크를 아주 쉽게 구현할 수 있었어요!”</div>

또 다른 이점으로, ktown4u 팀은 나쵸링크를 쓰면서 **딥링크 관련 구현 부담을 줄일 수 있었다**고 합니다.

개발자가 직접 `apple-app-site-association`이나 `assetlinks.json` 파일을 호스팅하고 관리할 필요가 없고, nachocode가 제공하는 기본 도메인을 활용하므로 **별도 도메인 비용이나 HTTPS 인증서 관리 부담도 없습니다.** 딥링크의 복잡한 부분을 nachocode가 대신 처리해주므로, 개발팀은 **서비스 로직 구현과 콘텐츠 준비에 집중**할 수 있었습니다.

---

<details>
  <summary>

## 자주 묻는 질문 (FAQ) {#faq}

  </summary>

**Q1. Firebase Dynamic Link를 대체할 수 있나요?**

- 네. 나쵸 링크는 **Firebase Dynamic Link의 종료를 대비해 설계**되었으며, 동일한 기능을 제공하면서도 Android [**앱 링크** (**App Link**)](./app-link)와 iOS [**유니버셜 링크** (**Universal Link**)](./universal-link)를 표준 방식으로 지원합니다.

**Q2. `targeturl` 없이 사용할 수도 있나요?**

- 네. `targeturl`이 없으면 나쵸 링크는 앱을 실행하거나, 앱이 없으면 스토어로 안내하는 용도로 동작합니다.

**Q3. 도메인을 직접 소유해야 하나요?**

- 아닙니다. 나쵸 링크는 `{서비스명}.nachocode.link` 서브도메인과 SSL 인증서, 인증 파일을 nachocode가 제공하므로 별도의 도메인 관리가 필요 없습니다. 독자 도메인 연결은 추후 제공될 예정입니다.

**Q4. 누가 신청할 수 있나요?**

- **앱이 아직 없어도, 플랜에 관계없이** [**개설 신청**](https://nachocode.link/apply)을 할 수 있습니다. 비즈니스 플랜 이상의 고객사에 우선 제공되며, 담당자 확인 후 nachocode로 만든 앱에 연결해 드립니다.

**Q5. `/`와 `/open`은 무엇이 다른가요?**

- `/`는 **앱 설치**를 우선합니다. 앱이 없는 iPhone에서는 App Store로 바로 이동합니다. `/open`은 **앱 열기**를 우선하므로 기존 앱 사용자에게 보내는 메시지·알림에 알맞습니다. ([루트 경로와 오픈 경로](#root-open-difference))

**Q6. iPhone Safari에 링크를 입력하면 왜 앱이 열리지 않나요?**

- Safari 주소창에 직접 입력한 주소는 웹 주소로 처리되어 유니버셜 링크가 동작하지 않습니다. 테스트할 때는 링크를 메모 앱에 붙여 넣고 길게 눌러 보세요. 연결이 정상이라면 앱으로 여는 메뉴가 나타납니다.

**Q7. 여러 언어와 해외 스토어도 지원하나요?**

- 네. `lang`으로 안내 페이지의 언어를, `country`로 보낼 App Store의 국가를 정할 수 있습니다. ([언어와 국가 지정하기](#query-parameters))

**Q8. 웹사이트에 "앱에서 보기" 버튼을 넣을 수 있나요?**

- 네. 나쵸 링크를 개설한 뒤 [**앱 열기 위젯**](https://nachocode.link/widget)에서 팝업이나 배너를 만들어 코드를 웹사이트에 붙여 넣으면 됩니다. ([앱 열기 위젯](#nachocode-link-widget))

</details>

---

:::tip 기술 지원
nachocode 팀은 여러분의 성공적인 프로젝트 구현을 위해 항상 도움을 준비하고 있습니다. **나쵸 링크 개설이나 추가적인 기술적인 질문이나 피드백**이 있다면 언제든지 [**nachocode 지원팀**](mailto:support@nachocode.io)에 문의 해주세요.
:::
