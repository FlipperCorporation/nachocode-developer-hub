---
sidebar_label: '목차'
pagination_label: 'SDK 릴리즈노트 목차'
description: nachocode Client SDK Version 1 릴리즈 버전별 변경 사항을 확인할 수 있습니다.
keywords:
  [
    SDK 릴리즈노트,
    nachocode Client SDK,
    SDK 버전 목록,
    SDK 릴리즈 히스토리,
    SDK 업데이트 내역,
    Release Notes,
    Changelog,
  ]
image: /img/docs/releases/release_note_sdk.png
---

# nachocode Client SDK 릴리즈 노트

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/releases/release_note_sdk.png'/>

> 🔔 **최신화 일자:** 2026-11-26

nachocode JavaScript Client SDK **Version 1**의 주요 업데이트 내용을 정리한 릴리즈 노트입니다.

---

## 🚀 최신 SDK 릴리즈

- [ver.1.11.4 릴리즈 노트](./release-v-1-11-4)

- **항상 최신 버전 가져오기 (`@latest`)**

  ```html
  <script src="https://cdn.nachocode.io/nachocode/client-sdk/@latest/client-sdk.min.js"></script>
  ```

- **현재 배포된 최신 버전 가져오기 (`@1.11.4`)**

  ```html
  <script src="https://cdn.nachocode.io/nachocode/client-sdk/@1.11.4/client-sdk.min.js"></script>
  ```

---

## 📖 전체 릴리즈 노트 목록

아래 목록에서 각 버전에서 추가되거나 개선된 기능과 변경 사항을 확인할 수 있습니다.

| 버전                             | 릴리즈 날짜 | 주요 내용                                                |
| -------------------------------- | ----------- | -------------------------------------------------------- |
| [ver.1.11.4](./release-v-1-11-4) | 2026-11-26  | 동시 호출 안정성 강화, 방어 코드 보강, 버그 수정         |
| [ver.1.11.3](./release-v-1-11-3) | 2026-08-13  | locale 네임스페이스 추가, 다국가 지원 기능 추가          |
| [ver.1.11.2](./release-v-1-11-2) | 2026-08-06  | setUserId 동작 개선, 네이티브 앱 설정 화면 열기 추가     |
| [ver.1.11.1](./release-v-1-11-1) | 2026-07-24  | 통신사 앱 사용자 토큰 관리 기능 추가                     |
| [ver.1.11.0](./release-v-1-11-0) | 2026-07-15  | Firebase 연동 기능, 스토어 국가 코드 조회 추가           |
| [ver.1.10.5](./release-v-1-10-5) | 2026-06-26  | getSafeAreaInsets 기능 확장                              |
| [ver.1.10.4](./release-v-1-10-4) | 2026-06-17  | 사용자 탈퇴 (데이터 초기화) 기능 추가                    |
| [ver.1.10.3](./release-v-1-10-3) | 2026-04-29  | 로컬 푸시 알림 그룹핑 기능 추가                          |
| [ver.1.10.2](./release-v-1-10-2) | 2026-03-27  | 마케팅 푸시 설정 일괄 저장, 형식 변경 등                 |
| [ver.1.10.1](./release-v-1-10-1) | 2026-03-24  | 마케팅 푸시 설정 반환 형식 변경 등                       |
| [ver.1.10.0](./release-v-1-10-0) | 2026-03-05  | 사용자 식별자 관리, 마케팅 수신 동의 관리 등             |
| [ver.1.9.0](./release-v-1-9-0)   | 2026-01-15  | Naver 연동 기능, Facebook Meta 앱 이벤트 로깅 등         |
| [ver.1.8.0](./release-v-1-8-0)   | 2025-10-29  | 네비게이션, 로딩 인디케이터 제어, 안전 영역 조회 등      |
| [ver.1.7.0](./release-v-1-7-0)   | 2025-09-26  | AppsFlyer 연동 기능 추가                                 |
| [ver.1.6.3](./release-v-1-6-3)   | 2025-07-28  | OS 기본 브라우저 엔진으로 링크 열기, 내부 로직 최적화 등 |
| [ver.1.6.2](./release-v-1-6-2)   | 2025-07-09  | 위치 정보 가져오기, 사용성 개선 등                       |
| [ver.1.6.1](./release-v-1-6-1)   | 2025-06-20  | 토픽 구독 반환 방식 수정, 클립보드 버그 수정 등          |
| [ver.1.6.0](./release-v-1-6-0)   | 2025-06-12  | 토픽 구독, 인앱 리뷰 요청, 스토어 이동 기능 추가         |
| [ver.1.5.0](./release-v-1-5-0)   | 2025-04-18  | Kakao/Google 소셜 로그인 지원 등                         |
| [ver.1.4.2](./release-v-1-4-2)   | 2025-02-19  | 설정 페이지 열기, 키보드 감지 이벤트 추가                |
| [ver.1.4.1](./release-v-1-4-1)   | 2025-02-12  | 로컬 푸시 알림 기능 추가                                 |
| [ver.1.4.0](./release-v-1-4-0)   | 2025-02-06  | QR 코드 스캔, Apple/Facebook 로그인 지원 등              |
| [ver.1.3.0](./release-v-1-3-0)   | 2024-11-20  | 생체 인증, 배터리 상태 확인 기능 추가 등                 |
| [ver.1.2.0](./release-v-1-2-0)   | 2024-10-02  | 백키 제어, 내부 저장소 기능 추가 등                      |
| [ver.1.1.0](./release-v-1-1-0)   | 2024-08-20  | 공유하기, 진동/햅틱 기능 추가                            |
| [ver.1.0.3](./release-v-1-0-3)   | 2024-06-19  | 탭바 제어, 브라우저 열기 기능 추가                       |
| [ver.1.0.2](./release-v-1-0-2)   | 2024-04-09  | 초기화 완료 이벤트 수신 기능 추가                        |
| [ver.1.0.0](./release-v-1-0-0)   | 2024-03-14  | 초기화, 푸시 토큰 등록 기능 추가 등                      |

---
