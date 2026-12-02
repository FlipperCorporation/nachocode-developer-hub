---
sidebar_label: 'ver.2.0.0 (26.11.30)'
description: nachocode iOS App Source ver.2.0.0의 릴리즈노트입니다.
keywords:
  [
    앱소스 릴리즈노트,
    iOS 앱소스,
    아이폰 앱소스,
    App Source Release Note,
    앱소스 업데이트,
    ver.2.0.0,
    v2.0.0,
  ]
image: /img/docs/releases/release_note_ios_detail.png
---

# Release: ver.2.0.0 (2026-11-30)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_ios_detail.png'/>

> 🔔 **배포 일자:** 2026-11-30

nachocode iOS App Source **2.0.0** 버전이 반영되었습니다.

이번 업데이트 **ver.2.0.0**은 **네이티브 탭바**를 도입한 Version 2의 첫 번째 릴리즈입니다. 탭바 동작이 전반적으로 개선되었습니다.

## 개선 및 수정 사항

- **네이티브 탭바** : 탭바가 웹이 아닌 네이티브 UI로 제공됩니다. 시스템 탭바와 캡슐(플로팅) 탭바를 지원하며, 탭 전환과 터치 시 햅틱 피드백이 개선되었습니다.
- **탭바 자동 숨김** : 화면 하단에 고정된 요소(고정 버튼, 바텀시트, 팝업, 모달 등)가 감지되면 탭바가 자동으로 숨겨집니다. shadow DOM, iframe, 반투명 배경막 안의 팝업도 감지합니다.
- **탭바 숨김 페이지 지정** : 지정한 페이지에서는 하단 고정 요소와 관계없이 탭바가 항상 숨겨집니다.
- **푸시·딥링크 진입** : 푸시, 딥링크, 위젯으로 들어온 페이지에 하단 고정 요소가 있으면 뒤로 갈 곳이 없어도 탭바가 숨겨집니다.
- **뒤로가기** : 홈 탭이 아닌 탭의 메인 주소에서 뒤로가기를 하면 앱이 종료되는 대신 홈 탭으로 이동합니다.
- **채널톡** : 채널톡 연동이 추가되었으며, 앱 설정 화면 URL이 앱에 반영됩니다.
- **팝업 결제** : `window.open`으로 열린 팝업(예: PayPal 결제)에서 결제가 실패하던 문제가 수정되었습니다.
- **1.x 수정 사항 반영** : Version 1의 ver.1.11.6 ~ ver.1.11.7 개선 및 수정 사항이 포함되었습니다.

## 업데이트 적용 방법

nachocode iOS AppSource **ver.2.0.0**의 변경 사항을 앱에 반영하려면 아래 경로에서 신규 버전의 앱을 다시 빌드하여 적용 가능합니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **iOS 앱 빌드** > **새 버전 만들기**
:::
