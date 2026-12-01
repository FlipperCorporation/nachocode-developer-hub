---
sidebar_label: 'ver.1.11.10 (26.11.18)'
description: nachocode Android App Source ver.1.11.10의 릴리즈노트입니다.
keywords:
  [
    앱소스 릴리즈노트,
    Android 앱소스,
    안드로이드 앱소스,
    App Source Release Note,
    앱소스 업데이트,
    ver.1.11.10,
    v1.11.10,
    웹 응답,
    권한 요청,
    카카오 로그아웃,
    회원 탈퇴,
    푸시 권한,
  ]
image: /img/docs/releases/release_note_android_detail.png
---

# Release: ver.1.11.10 (2026-11-18)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_android_detail.png'/>

> 🔔 **배포 일자:** 2026-11-18

nachocode Android App Source **1.11.10** 버전이 반영되었습니다.

이번 업데이트 **ver.1.11.10**에서는 웹과 앱 간 응답 처리, 권한 요청, 카카오 로그인 관련 기능이 개선되었습니다.

## 개선 및 수정 사항

- **웹 응답 처리** : 응답 데이터에 작은따옴표(`'`), 역슬래시(`\`), 줄바꿈이 포함된 경우 웹으로 응답이 전달되지 않거나 한글이 깨지던 문제가 수정되었습니다.
- **권한 응답** : 권한 확인 응답에 요청한 권한 종류를 나타내는 `type` 값이 함께 전달됩니다. 기존 필드는 그대로 유지됩니다.
- **동시 권한 요청** : 여러 권한을 동시에 요청해도 응답이 서로 섞이지 않도록 개선되었습니다.
- **푸시 권한** : 시스템 알림 권한 창의 결과가 웹으로 전달되지 않던 문제가 수정되었습니다.
- **카카오** : 카카오 로그아웃·연결 끊기(unlink) 요청의 성공/실패 결과가 웹으로 전달됩니다.
- **뒤로가기** : 페이지를 새로 고치거나 이동할 때 이전 페이지에서 등록한 뒤로가기(backKey) 설정이 남아 뒤로가기 동작에 영향을 주던 문제가 수정되었습니다.
- **회원 탈퇴** : 회원 탈퇴 요청 시 서버 응답을 기다리지 않고 로컬 로그아웃을 바로 처리하며, 서버 요청이 실패해도 앱이 게스트 상태로 전환됩니다.

## 업데이트 적용 방법

nachocode Android AppSource **ver.1.11.10**의 변경 사항을 앱에 반영하려면 아래 경로에서 신규 버전의 앱을 다시 빌드하여 적용 가능합니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **안드로이드 앱 빌드** > **새 버전 만들기**
:::
