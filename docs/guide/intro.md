---
sidebar_label: 서비스 소개
pagination_label: nachocode 서비스 소개
description: nachocode는 웹 개발자를 위한 하이브리드 앱 빌드 플랫폼입니다. 강력한 SDK와 API 개발자 도구를 통해 푸시 알림, 인앱 결제, 생체 인증, QR 코드 스캐너, 디바이스 제어 등 고급 네이티브 기능을 손쉽게 구현하여, 혁신적인 하이브리드 앱 개발을 실현할 수 있습니다. nachocode 개발자 가이드에서 각 기능을 원활히 사용하기 위한 설정과 사용법을 확인하세요.
keywords:
  [
    앱 빌더,
    하이브리드 앱,
    하이브리드 앱 빌더,
    네이티브 앱,
    웹뷰 앱,
    푸시 알림,
    딥링크,
    인앱 결제,
    Hybrid App,
    안드로이드,
    Android,
    iOS,
    WebView,
    WKWebView,
    나쵸코드,
    nachocode,
  ]
image: /img/docs/thumbnails/GUIDE/intro.png
---

# nachocode 서비스 소개 {#intro}

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';
import { YouTubePlayer } from '@site/src/components/common/video/youtube-player';

<ThumbnailImage src='/img/docs/thumbnails/GUIDE/intro.png'/>

> 🔔 **최신화 일자:** 2026-12-30

<!-- 2025-10-13 개인화푸시 unavailable users 웹훅 추가에 따른 내용 신규 생성 -->

## nachocode 서비스

nachocode는 **비개발자와 웹 개발자 모두를 위한 강력한 노코드 & 로우코드 하이브리드 앱 빌드 서비스**입니다.  
간단한 설정만으로 앱을 생성할 수 있어 개발 경험이 없는 사용자도 쉽게 활용할 수 있으며, 웹 개발자는 SDK와 API를 활용해 **푸시 알림, 인앱 결제, 생체 인증, QR 코드 스캐너, 디바이스 제어** 등 다양한 네이티브 기능을 손쉽게 통합하여 고도화된 하이브리드 앱을 구현할 수 있습니다.

<YouTubePlayer id='gPOwn_Gb8Zs' title='nachocode 소개 영상' caption='웹사이트 주소만 입력하면 앱이 됩니다. nachocode 소개 영상 (33초)' />

:::tip 하이브리드 앱이란?
**하이브리드 앱**(Hybrid App)은 **웹 기술**(HTML, CSS, JavaScript)로 제작된 애플리케이션을 **네이티브 앱**(WebView 형태)으로 패키징해, **모바일 플랫폼**(iOS/Android)에서 실행할 수 있도록 만든 형태를 말합니다. **웹 앱과 네이티브 앱의 장점을 결합한 방식**으로, 개발 효율성과 확장성을 모두 확보할 수 있습니다.
:::

nachocode는 단순히 웹을 앱으로 웹을 앱으로 감싸는 수준을 넘어, **자동화된 빌드 시스템, 실시간 푸시 알림 전송, 데이터 분석, 운영 도구, 그리고 확장 가능한 SDK와 API 개발자 도구**까지 모두 한 플랫폼에서 제공합니다. 이를 통해 누구나 빠르게 앱을 출시할 수 있으며, 개발자는 유연한 커스터마이징으로 전문적인 수준의 하이브리드 앱을 쉽게 구현할 수 있습니다.

---

## 노코드 앱 빌드 플랫폼 {#no-code}

nachocode의 **노코드 대시보드**를 통해 누구나 쉽고 빠르게 Android 및 iOS 앱을 생성할 수 있습니다.  
웹사이트 주소만 입력하면 즉시 앱으로 빌드가 가능하며, 대시보드를 통해 다양한 앱 기능을 손쉽게 설정할 수 있습니다.  
nachocode 대시보드는 직관적인 인터페이스로 구성되어 있어, 비개발자도 클릭 몇 번으로 앱을 빌드하고 필요한 기능을 추가할 수 있습니다.  
어려운 프로그래밍 과정 없이도 앱의 스플래시 화면, 탭바, 푸시 알림 등을 손쉽게 설정할 수 있습니다.

:::info 대시보드 체험하기
➡️ [nachocode 대시보드 체험하기](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)
:::

---

## 로우코드 개발자 도구 (SDK 및 API) {#low-code}

nachocode는 웹 개발자들이 네이티브 앱의 고급 기능을 활용할 수 있도록 **SDK**와 **API**를 제공합니다. nachocode에서 이미 구축한 다양한 네이티브 기능을 간단히 통합하고 확장하여 네이티브 앱 개발의 복잡성을 크게 줄일 수 있습니다.

nachocode SDK와 API를 활용해 몇 줄의 코드만으로 네이티브 앱 기능을 구현할 수 있습니다.

### **nachocode Client SDK** {#nachocode-client-sdk}

- 웹 개발 환경에서는 접근하기 어려운 네이티브 기능(생체 인증, 진동, QR 리더기, 내부 브라우저 등)을 제공합니다.
- 권한 요청 시점 제어 및 앱 실행 상태(포그라운드/백그라운드) 감지를 지원합니다.
- 간단하고 직관적인 인터페이스로 개발 속도를 향상시킵니다.
- 웹 개발자가 네이티브 앱을 제어하고 사용자 경험을 강화하는 데 필요한 모든 기능을 손쉽게 통합할 수 있습니다.

:::info SDK 기능 살펴보기
➡️ [nachocode Client SDK 기능 살펴보기](/docs/sdk/intro)
:::

---

### **nachocode API** {#nachocode-open-api}

- nachocode API는 앱 서비스와 사용자 데이터를 효율적으로 관리하고 확장할 수 있도록 설계된 강력한 인터페이스를 제공합니다.
- 대량의 푸시 알림 전송 등을 서버 대 서버 요청으로 실행 가능합니다.
- 사용자 맞춤형 메시지와 이벤트 트리거를 제공합니다.
- 전송 성공 및 실패 결과 관리 기능을 제공합니다.

nachocode API는 현재 푸시 알림 전송에 중점을 두고 있으며, 앞으로 다양한 API 기능이 추가될 예정입니다.

:::info API 기능 살펴보기
➡️ [nachocode API 기능 살펴보기](/docs/api/intro)
:::

---

## nachocode 앱 구조 {#nachocode-app-architecture}

![nachocode_application](/img/docs/nachocode_app.png)

nachocode에서 빌드한 앱들은 위 구조를 통해 앱 사용자들에게 다양한 기능을 제공할 수 있게 설계돼있습니다.

nachocode를 활용하여 만들어진 네이티브 앱들은 nachocode Client SDK를 통해 웹 클라이언트에서 **Nacho Native APIs**에 접근할 수 있습니다.

:::info 나쵸코드 앱 자세히 살펴보기
➡️ [nachocode 앱소스 가이드](/docs/guide/app-source)를 통해 나쵸코드 앱을 자세히 살펴보세요.
:::

---

## 가이드 문서 구조 {#developer-guide}

**nachocode 개발자 가이드**는 nachocode **서비스의 기능** 혹은 **SDK 기능**을 원활하게 사용하기 위한 정보를 제공합니다.

nachocode 개발자 가이드 문서는 아래와 같은 구조로 구성되어 있습니다:

### 1. [**앱소스** (**App Source**)](./app-source) {#app-source}

nachocode 플랫폼에서 제공하는 **앱 소스코드**에 대한 내용을 설명합니다.

:::info 앱소스 가이드 보러가기
➡️ [앱소스(App Source) 가이드](./app-source)
:::

### 2. [**푸시 알림** (**Push Notification**)](./push) {#push-notification}

nachocode 플랫폼에서 제공하는 **푸시 토큰**과 **푸시 알림**에 대한 내용을 설명합니다.
푸시 알림 전송에 필요한 준비 과정과 프로세스를 확인할 수 있습니다.

:::info 푸시 알림 가이드 보러가기
➡️ [푸시 토큰](./push/push-token)  
➡️ [개인화 푸시](./push/personal-push)  
➡️ [토픽 푸시](./push/topic-push)  
➡️ [전체 푸시](./push/all-push)  
➡️ [로컬 푸시](./push/local-push)  
➡️ [마케팅 푸시](./push/marketing-push)  
:::

### 3. [**딥링크** (**Deep Link**)](./deep-link) {#deep-link}

nachocode 플랫폼에서 제공하는 **딥링크**에 대한 내용을 설명합니다.
딥링크 기능에 대한 기본 구조와 역할, 설정에 필요한 준비 과정과 어떤 방식으로 활용할 수 있는지 확인할 수 있습니다.

:::info 딥링크 가이드 보러가기
➡️ [딥링크 개요](./deep-link/intro)  
➡️ [URI 스킴](./deep-link/uri-scheme)  
➡️ [인텐트 스킴](./deep-link/intent-scheme)  
➡️ [유니버셜 링크](./deep-link/universal-link)  
➡️ [앱 링크](./deep-link/app-link)  
➡️ [나쵸 링크](./deep-link/nachocode-link)
:::

### 4. [**인앱 결제** (**In App Purchase**)](./iap) {#in-app-purchase}

nachocode 플랫폼에서 제공하는 **인앱 결제** 기능 사용 시 필요한 설정에 대한 내용을 설명합니다.
**인앱 결제** 기능에 대한 정보 및 정책, 처리 예시 등을 확인할 수 있습니다.

:::info 인앱 결제 가이드 보러가기
➡️ [인앱 결제 가이드](./iap)
:::

### 5. [**웹훅** (**Web Hook**)](./webhook/overview) {#web-hook}

nachocode 플랫폼에서 제공하는 **웹훅**에 대한 내용을 설명합니다.

웹훅의 공통적인 요청 정보 및 테스트 방법 등을 확인할 수 있습니다.

:::info 웹훅 가이드 보러가기
➡️ [웹훅 가이드](./webhook/overview)
:::

#### 5-1. 인앱결제 웹훅 {#web-hook-iap}

인앱결제 **구매**, **환불** 웹훅에 관한 정보 및 요청 본문 예시를 확인할 수 있습니다.

:::info 인앱결제 구매 웹훅 가이드 보러가기
➡️ [인앱결제 **구매** 웹훅 가이드](./webhook/iap/purchase)  
➡️ [인앱결제 **환불** 웹훅 가이드](./webhook/iap/refund)
:::

#### 5-2. 개인화푸시 웹훅 {#web-hook-personal-push}

개인화 푸시 **전송불가 유저** 웹훅에 관한 정보 및 요청 본문 예시를 확인할 수 있습니다.

:::info 개인화 푸시 웹훅 가이드 보러가기
➡️ [개인화 푸시 **전송불가 유저** 웹훅 가이드](./webhook/personal-push/unavailable-users)
:::

### 6. [**유저 에이전트** (**User Agent**)](./user-agent) {#user-agent}

nachocode 플랫폼에서 제공하는 커스텀 User Agent에 대한 내용을 설명합니다.
**User Agent** 기능에 대한 기본 구조와 역할, 어떤 방식으로 활용할 수 있는지 확인할 수 있습니다.

:::info 유저 에이전트 가이드 보러가기
➡️ [User Agent 가이드](./user-agent/user-agent-definition)
:::

### 7. [**샌드박스 앱** (**Sandbox App**)](./sandbox/sandbox-overview) {#sandbox-app}

nachocode 플랫폼에서 제공하는 **샌드박스 앱**에 대한 내용을 설명합니다.
샌드박스 앱을 통해 실제 앱 환경에서 웹 개발을 테스트하고 디버깅할 수 있는 방법을 확인할 수 있습니다.

:::info 샌드박스 앱 가이드 보러가기
➡️ [샌드박스 앱 개요](./sandbox/sandbox-overview)  
➡️ [디버깅하기](./sandbox/sandbox-inspector)
:::

### 8. [**비밀번호 자동완성** (**Password Autofill**)](./password-autofill/overview) {#password-autofill}

앱의 로그인 화면에서 **저장된 비밀번호를 자동완성**하는 방법을 설명합니다.
플랫폼마다 필요한 설정이 다르므로, Android와 iOS의 도메인 연결 설정과 적용 확인 방법을 각각 확인할 수 있습니다.

:::info 비밀번호 자동완성 가이드 보러가기
➡️ [Android 비밀번호 자동완성 가이드](./password-autofill/android)  
➡️ [iOS 비밀번호 자동완성 가이드](./password-autofill)
:::

---

:::tip 문의하기
**nachocode 가이드**를 활용하여 다양하고 강력한 기능들을 사용하기 위한 설정을 진행해보세요!  
궁금한 점이 있다면 [support@nachocode.io](mailto:support@nachocode.io)로 문의해주세요.
:::
