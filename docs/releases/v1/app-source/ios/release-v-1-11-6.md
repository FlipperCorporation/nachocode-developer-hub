---
sidebar_label: 'ver.1.11.6 (26.11.18)'
description: nachocode iOS App Source ver.1.11.6의 릴리즈노트입니다.
keywords:
  [
    앱소스 릴리즈노트,
    iOS 앱소스,
    아이폰 앱소스,
    App Source Release Note,
    앱소스 업데이트,
    ver.1.11.6,
    v1.11.6,
    IAP,
    Ask to Buy,
    웹 응답,
    권한 요청,
    로컬 푸시,
    회원 탈퇴,
    스플래시,
  ]
image: /img/docs/releases/release_note_ios_detail.png
---

# Release: ver.1.11.6 (2026-11-18)

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_ios_detail.png'/>

> 🔔 **배포 일자:** 2026-11-18

nachocode iOS App Source **1.11.6** 버전이 반영되었습니다.

이번 업데이트 **ver.1.11.6**에서는 인앱결제, 웹과 앱 간 응답 처리, 권한 요청, 로컬 푸시가 개선되었습니다.

## 개선 및 수정 사항

- **인앱결제** : 승인 대기(구매 요청 승인 등)로 결제가 바로 완료되지 않는 경우에도 웹으로 승인 대기 상태가 응답됩니다. 승인이 완료되면 이어서 결제 검증이 진행됩니다. 검증되지 않은 결제 결과도 응답이 끊기지 않고 실패로 전달됩니다.
- **웹 응답 처리** : 응답 데이터에 작은따옴표(`'`), 역슬래시(`\`), 줄바꿈이 포함된 경우 웹으로 응답이 전달되지 않던 문제가 수정되었습니다.
- **권한 응답** : 권한 확인 응답에 요청한 권한 종류를 나타내는 `type` 값이 함께 전달됩니다. 기존 필드는 그대로 유지되며, `type`이 없거나 알 수 없는 값이면 오류로 응답합니다.
- **로컬 푸시** : SDK가 전달하는 예약 시간(초 단위 Unix timestamp)을 올바르게 계산하도록 수정되어, 예약한 시각에 로컬 푸시가 발송됩니다.
- **회원 탈퇴** : 회원 탈퇴 요청 시 서버 응답을 기다리지 않고 로컬 로그아웃을 바로 처리합니다.
- **스플래시** : 스플래시 영상 정보를 불러오지 못할 때 스플래시 화면이 멈추던 문제가 수정되었습니다.
- **프로젝트 설정** : 불필요한 전역 AccentColor 설정이 제거되었습니다.

## 업데이트 적용 방법

nachocode iOS AppSource **ver.1.11.6**의 변경 사항을 앱에 반영하려면 아래 경로에서 신규 버전의 앱을 다시 빌드하여 적용 가능합니다.

:::info 업데이트 적용
[**나쵸코드 대시보드**](https://nachocode.io/?utm_source=docs&utm_medium=documentation&utm_campaign=devguide) > **앱 빌드** > **iOS 앱 빌드** > **새 버전 만들기**
:::
