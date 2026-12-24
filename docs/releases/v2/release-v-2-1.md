---
sidebar_label: 'ver.2.1'
description: nachocode 앱소스(Android, iOS) ver.2.1의 릴리즈노트입니다. Apple 로그인(Firebase) 옵션, iOS 비밀번호 자동완성, 통신사 위젯 KT 지원이 추가되었습니다.
keywords:
  [
    릴리즈노트,
    앱소스 릴리즈노트,
    Android 앱소스,
    iOS 앱소스,
    App Source Release Note,
    Apple 로그인,
    애플 로그인,
    Firebase Apple 로그인,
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

> 🔔 **최신화 일자:** 2026-12-24

**ver.2.1**은 nachocode **Version 2**의 두 번째 마이너 릴리즈입니다. **Apple 로그인 (Firebase)** 옵션이 추가되어 Android와 iOS 앱 모두에서 Firebase 인증 기반의 Apple 로그인을 사용할 수 있습니다. 또한 iOS에 **비밀번호 자동완성**, Android·iOS 통신사 위젯에 **KT 사용량 표시**가 추가되었습니다.

| 플랫폼              | 최신 버전               | 배포 일자  |
| ------------------- | ----------------------- | ---------- |
| [iOS](#ios)         | [2.1.0](#ios-2-1-0)     | 2026-12-23 |
| [Android](#android) | [2.1.0](#android-2-1-0) | 2026-12-23 |

---

## 한눈에 보기 {#highlights}

### 새로운 기능 {#highlights-new-features}

- **Apple 로그인 (Firebase)** : Firebase 인증을 사용하는 Apple 로그인 옵션이 새로 추가되었으며, **Android와 iOS 모두** 제공됩니다.
- **비밀번호 자동완성** : 로그인 시 입력한 아이디와 비밀번호를 시스템의 비밀번호 저장 창으로 저장하고, 이후 자동완성으로 사용할 수 있습니다. **SDK를 통해 사용해야 합니다.** _(iOS)_
- **통신사 위젯 KT 지원** : 통신사 위젯에서 KT 회선의 음성, 영상·부가, SMS, 데이터 사용량을 표시합니다. _(Android·iOS)_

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
