---
sidebar_label: 'ver.1.11.11 (26.11.24)'
description: nachocode Android App Source ver.1.11.11의 릴리즈노트입니다.
keywords:
  [
    앱소스 릴리즈노트,
    Android 앱소스,
    안드로이드 앱소스,
    App Source Release Note,
    앱소스 업데이트,
    ver.1.11.11,
    v1.11.11,
    카메라,
    마이크,
    자동재생,
    SKT 위젯,
    무료데이터,
  ]
image: /img/docs/releases/release_note_android_detail.png
---

# Release: ver.1.11.11 (2026-11-24)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_android_detail.png'/>

> 🔔 **배포 일자:** 2026-11-24

nachocode Android App Source **1.11.11** 버전이 반영되었습니다.

이번 업데이트 **ver.1.11.11**에서는 웹 미디어 권한과 영상 재생, 통신사 위젯이 개선되었습니다.

## 개선 및 수정 사항

- **웹 카메라·마이크 권한** : 웹에서 카메라와 마이크를 함께 요청할 때 마이크 권한만 확인되거나 카메라 권한 확인이 생략되던 문제가 수정되었습니다. 허용된 항목만 웹에 전달되며, 허용된 항목이 없으면 요청이 거부 처리됩니다.
- **영상 자동재생** : 소리가 있는 영상도 사용자의 터치 없이 재생을 시작할 수 있도록 개선되었습니다.
- **통신사 위젯** : SKT 요금제의 기본 데이터와 결합·추천 무료데이터가 있는 경우 두 항목이 합산되어 표시됩니다.

## 업데이트 적용 방법

nachocode Android AppSource **ver.1.11.11**의 변경 사항을 앱에 반영하려면 아래 경로에서 신규 버전의 앱을 다시 빌드하여 적용 가능합니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **안드로이드 앱 빌드** > **새 버전 만들기**
:::
