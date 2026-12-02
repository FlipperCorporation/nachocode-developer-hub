---
sidebar_label: 'ver.2.0.0 (26.11.30)'
description: nachocode Android App Source ver.2.0.0의 릴리즈노트입니다.
keywords:
  [
    앱소스 릴리즈노트,
    Android 앱소스,
    안드로이드 앱소스,
    App Source Release Note,
    앱소스 업데이트,
    ver.2.0.0,
    v2.0.0,
  ]
image: /img/docs/releases/release_note_android_detail.png
---

# Release: ver.2.0.0 (2026-11-30)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_android_detail.png'/>

> 🔔 **배포 일자:** 2026-11-30

nachocode Android App Source **2.0.0** 버전이 반영되었습니다.

이번 업데이트 **ver.2.0.0**은 **네이티브 탭바**와 Kotlin 기반 앱소스를 도입한 Version 2의 첫 번째 릴리즈입니다. 탭바 동작이 전반적으로 개선되었습니다.

## 개선 및 수정 사항

- **네이티브 탭바** : 탭바가 웹이 아닌 네이티브 UI로 제공됩니다. 시스템 탭바와 캡슐(플로팅) 탭바를 지원하며, 탭 전환과 터치 시 햅틱 피드백이 개선되었습니다.
- **탭바 자동 숨김** : 화면 하단에 고정된 요소(고정 버튼, 바텀시트, 팝업, 모달 등)가 감지되면 탭바가 자동으로 숨겨집니다. shadow DOM, iframe, 반투명 배경막 안의 팝업도 감지합니다.
- **탭바 숨김 페이지 지정** : 지정한 페이지에서는 하단 고정 요소와 관계없이 탭바가 항상 숨겨집니다.
- **푸시·딥링크 진입** : 푸시, 딥링크, 위젯으로 들어온 페이지에 하단 고정 요소가 있으면 뒤로 갈 곳이 없어도 탭바가 숨겨집니다.
- **뒤로가기** : 홈 탭이 아닌 탭의 메인 주소에서 뒤로가기를 하면 앱이 종료되는 대신 홈 탭으로 이동합니다.
- **채널톡** : 채널톡 연동이 추가되었으며, 앱 설정 화면 URL이 앱에 반영됩니다.
- **인앱 브라우저** : 키보드가 올라올 때 입력창이 가려지지 않도록 개선되었고, `vh`·`dvh` 단위가 0 높이로 계산되던 문제와 다운로드가 동작하지 않던 문제가 수정되었습니다.
- **무료(테스트) 앱** : 무료(테스트) 앱에 상단 안내 띠와 안내 팝업이 표시되며, 이용이 차단된 앱은 차단 화면이 표시됩니다.
- **캡슐 탭바** : 타이틀이 없는 캡슐 탭바를 축소했을 때 아이콘이 아래로 쏠리던 문제가 수정되었습니다.
- **앱 구조 개선** : 앱소스가 Kotlin 기반으로 전환되어 안정성과 유지보수성이 개선되었습니다.
- **1.x 수정 사항 반영** : Version 1의 ver.1.11.6 ~ ver.1.11.11 개선 및 수정 사항이 포함되었습니다.

## 업데이트 적용 방법

nachocode Android AppSource **ver.2.0.0**의 변경 사항을 앱에 반영하려면 아래 경로에서 신규 버전의 앱을 다시 빌드하여 적용 가능합니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **Android 앱 빌드** > **새 버전 만들기**
:::
