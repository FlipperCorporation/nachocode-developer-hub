---
sidebar_label: V3 개요
pagination_label: 푸시 알림 V3 API 개요
description: nachocode 푸시 알림 V3 API의 공통 규칙을 안내합니다. 인증, 요청 한도, 멱등 키(Idempotency-Key), ID와 시각 형식, 크레딧 차감과 환급, 에러 응답 형식을 다룹니다.
keywords:
  [
    푸시 알림 V3,
    푸시 V3 API,
    개인화 푸시,
    토픽 푸시,
    예약 푸시,
    푸시 템플릿,
    멱등 키,
    Idempotency-Key,
    크레딧,
    나쵸코드 푸시,
    nachocode 푸시,
    푸시 API,
  ]
image: /img/docs/thumbnails/API/push.png
---

# 푸시 알림 V3 API 개요

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/API/push.png'/>

> 🔔 **최신화 일자:** 2026-12-21

<!-- 2026-12-18 최초 생성 / 푸시 알림 V3 API 공개 -->
<!-- 2026-12-21 기존 V2 API 안내에 V2 크레딧 차감(전송·토픽 구독·토큰 삭제) 추가 -->
<!-- 2026-12-21 환급 기준: 개인화 즉시 발송 접수 실패 추가, 기기 쪽 사유로 실패한 유저는 돌려주지 않음 명시 -->
<!-- 2026-12-21 멱등 키: 접수됐는지 알 수 없는 개인화 즉시 발송의 500은 같은 키로 다시 보낼 때 먼저 확인 -->

<br/>

푸시 알림 V3 API는 개인화 푸시, 나쵸토픽 푸시, 커스텀 토픽 푸시를 **하나의 발송 엔드포인트**로 보내고,
발송 결과와 예약을 **ID로 조회·취소**할 수 있게 한 API입니다. 자주 쓰는 메시지는 **템플릿**으로 저장해 두고 변수만 바꿔 보낼 수 있습니다.

이 문서는 V3 API 전체에 공통으로 적용되는 규칙을 다룹니다. 엔드포인트별 요청·응답은 아래 문서에서 확인하세요.

- [발송 · 발송 결과 조회](./notifications.endpoints)
- [예약 조회 · 취소](./schedules.endpoints)
- [템플릿 관리](./push-templates.endpoints)

:::info 기존 V2 API

기존 V2 푸시 API([개인화](../personal-push.endpoints), [토픽](../topic-push.endpoints), [전체](../all-push.endpoints))는 요청 형식과 성공 응답 형식을 바꾸지 않고 그대로 제공됩니다.
V2 API도 푸시 전송, 토픽 구독·구독 해제, 토큰 삭제에 크레딧을 차감하며, 크레딧이 모자라면 `402`를 돌려줍니다(토큰 삭제는 거절하지 않음). ([V2 푸시 API 크레딧](../../intro#v2-push-credits))
V3 API는 새로 연동할 때 쓰는 별도 API이며, V2에서 V3로 옮기지 않아도 기존 연동은 계속 동작합니다.

:::

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 주요 기능 {#v3-features}

| **기능**        | **설명**                                                                                                             |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| 하나의 발송 API | 발송 대상 유형(`INLINE_USER_IDS`, `NACHO_TOPIC`, `CUSTOM_TOPIC`)만 바꿔 개인화·나쵸토픽·커스텀 토픽 푸시를 보냅니다. |
| 변수 치환       | 제목·내용·링크·이미지 URL에 `${{name}}` 변수를 넣고, 유저별 값이나 기본값(fallback)으로 채웁니다.                    |
| 템플릿          | 메시지를 템플릿으로 저장해 두고 `templateId`로 보냅니다.                                                             |
| 발송 결과 조회  | 발송마다 받은 `notificationId`로 처리 상태와 집계(요청·성공·실패 수)를 조회합니다.                                   |
| 예약 조회·취소  | 예약마다 받은 `scheduleId`로 예약을 조회하고 취소합니다. 취소하면 차감한 크레딧을 돌려줍니다.                        |
| 멱등 키         | `Idempotency-Key` 헤더로 네트워크 재시도 때문에 같은 푸시가 두 번 나가는 일을 막습니다.                              |
| 필드 단위 에러  | 검증 에러 응답에 문제가 된 필드 경로(`field`)를 함께 돌려줍니다.                                                     |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 엔드포인트 목록 {#v3-endpoints}

| **Method** | **Path**                                      | **설명**         | **문서**                                                    |
| ---------- | --------------------------------------------- | ---------------- | ----------------------------------------------------------- |
| POST       | `/api/push/v3/notifications`                  | 푸시 발송·예약   | [보러가기](./notifications.endpoints#post-v3-notifications) |
| GET        | `/api/push/v3/notifications/{notificationId}` | 발송 결과 조회   | [보러가기](./notifications.endpoints#get-v3-notification)   |
| GET        | `/api/push/v3/schedules`                      | 예약 목록 조회   | [보러가기](./schedules.endpoints#get-v3-schedules)          |
| GET        | `/api/push/v3/schedules/{scheduleId}`         | 예약 조회        | [보러가기](./schedules.endpoints#get-v3-schedule)           |
| DELETE     | `/api/push/v3/schedules/{scheduleId}`         | 예약 취소        | [보러가기](./schedules.endpoints#delete-v3-schedule)        |
| POST       | `/api/push/v3/templates`                      | 템플릿 생성      | [보러가기](./push-templates.endpoints#post-v3-templates)    |
| GET        | `/api/push/v3/templates`                      | 템플릿 목록 조회 | [보러가기](./push-templates.endpoints#get-v3-templates)     |
| GET        | `/api/push/v3/templates/{templateId}`         | 템플릿 조회      | [보러가기](./push-templates.endpoints#get-v3-template)      |
| PATCH      | `/api/push/v3/templates/{templateId}`         | 템플릿 수정      | [보러가기](./push-templates.endpoints#patch-v3-template)    |
| DELETE     | `/api/push/v3/templates/{templateId}`         | 템플릿 삭제      | [보러가기](./push-templates.endpoints#delete-v3-template)   |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 이용 조건 {#v3-requirements}

- **플랜**: 플랜과 상관없이 모든 앱이 V3 API를 호출할 수 있습니다. 플랜별 크레딧 제공량은 [요금제 페이지](https://nachocode.io/pricing?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에서 확인하세요.
- **크레딧**: 발송과 예약은 크레딧을 차감합니다. 자세한 내용은 [크레딧 차감과 환급](#v3-credits)을 참고하세요.
- **푸시 설정**: nachocode 대시보드에 FCM 서비스 계정 파일을 등록해야 합니다.

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 인증 {#v3-authentication}

V3 API도 다른 nachocode API와 같은 헤더로 인증합니다. 반드시 **서버 사이드에서** 호출하세요.

| **Header**     | **Required** | **Description**                           |
| -------------- | ------------ | ----------------------------------------- |
| `x-api-key`    | ✔            | nachocode 대시보드에서 발급받은 API 키    |
| `x-secret-key` | ✔            | nachocode 대시보드에서 발급받은 Secret 키 |

API Key와 Secret Key는 nachocode 대시보드 **[앱 설정]** > **[개발자 설정]** 탭에서 발급할 수 있습니다. ➡️ [API 기본 사항 보러가기](../../intro)

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 요청 한도 {#v3-rate-limit}

- V3 API는 **API Key마다 1분에 400회**까지 받습니다. V3 엔드포인트 전체 호출 수를 합쳐서 셉니다.
- 1분 단위는 매분 0초에 새로 시작합니다.
- 한도를 넘으면 `429 ERR-AB-V3C-02`를 돌려주고, `Retry-After` 헤더에 다시 요청할 수 있을 때까지 남은 초를 담습니다.
- API Key 한도와 별도로, 같은 IP 주소에서 오는 요청 수도 nachocode API 전체를 합쳐 제한합니다. 이 한도를 넘으면 `429 ERR-AB-GRL-01`을 돌려줍니다. 이때도 `Retry-After` 헤더의 초만큼 기다린 뒤 다시 요청하세요.

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 17
Content-Type: application/json

{
  "statusCode": 429,
  "path": "/api/push/v3/notifications",
  "code": "ERR-AB-V3C-02",
  "message": "Too many requests for this API key. Please retry after the time given in the Retry-After header."
}
```

:::tip 많은 유저에게 보낼 때

개인화 발송 한 번에 최대 200명까지 보낼 수 있습니다. 같은 내용을 많은 유저에게 보낸다면 [나쵸토픽](./notifications.endpoints#v3-audience-config-definition) 또는 커스텀 토픽 발송을 검토하세요.

:::

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 멱등 키 (Idempotency-Key) {#v3-idempotency}

응답을 받지 못해 같은 요청을 다시 보낼 때, 같은 푸시가 두 번 나가거나 템플릿이 두 개 만들어지지 않도록 `Idempotency-Key` 헤더를 붙일 수 있습니다. **선택 사항**입니다.

- **받는 엔드포인트**: [`POST /api/push/v3/notifications`](./notifications.endpoints#post-v3-notifications), [`POST /api/push/v3/templates`](./push-templates.endpoints#post-v3-templates)
  - 다른 엔드포인트는 이 헤더를 사용하지 않습니다.
- **형식**: 공백과 제어 문자를 뺀 ASCII 문자 1~255자. UUID처럼 요청마다 겹치지 않는 값을 쓰세요.
  - 형식이 틀리거나 헤더를 여러 번 보내면 `400 ERR-AB-IDM-01`입니다.
- **범위**: 같은 앱, 같은 엔드포인트 안에서 같은 키를 같은 요청으로 봅니다.
- **보관 기간**: 처리를 마친 요청과, 접수됐는지 알 수 없는 요청(아래 표)은 **24시간** 동안 기억합니다.

| **상황**                                                                               | **응답**                                                                                                                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 처음 보낸 키                                                                           | 요청을 처리합니다.                                                                                                                                                                                                                                                                                                                              |
| 같은 키, 같은 본문, 처음 요청이 성공으로 끝남                                          | 다시 처리하지 않고 **처음 응답의 상태 코드와 본문**을 그대로 돌려줍니다. 응답 헤더에 `Idempotent-Replayed: true`가 붙습니다.                                                                                                                                                                                                                    |
| 같은 키, 같은 본문, 처음 요청이 아직 처리 중                                           | `409 ERR-AB-IDM-03`. 잠시 뒤 다시 요청하세요.                                                                                                                                                                                                                                                                                                   |
| 같은 키, 같은 본문, 처음 요청이 `500`으로 끝났지만 접수됐을 수 있음 (개인화 즉시 발송) | 처음 요청이 접수됐는지 먼저 확인합니다. 접수됐으면 다시 보내지 않고 처음 요청이 성공했을 때의 응답(`202`, 같은 `notificationId`)을 돌려주며 `Idempotent-Replayed: true`를 붙입니다. 접수되지 않았으면 처음 요청에서 차감한 크레딧을 돌려준 뒤 새 요청으로 처리합니다. 아직 확인할 수 없으면 `409 ERR-AB-IDM-03`입니다. 잠시 뒤 다시 요청하세요. |
| 같은 키, 다른 본문                                                                     | `409 ERR-AB-IDM-02`. 다른 요청에는 새 키를 쓰세요.                                                                                                                                                                                                                                                                                              |
| 같은 키, 처음 요청이 에러로 끝남 (위의 경우 제외)                                      | 키를 기억하지 않으므로 다시 처리합니다.                                                                                                                                                                                                                                                                                                         |

:::warning 주의

- 본문은 **보낸 JSON 그대로** 비교합니다. 필드 순서는 상관없지만, 값의 대소문자나 형식이 다르면(예: `"nacho_topic"`과 `"NACHO_TOPIC"`) 다른 본문으로 봅니다.
- 에러 응답은 기억하지 않습니다. 에러를 받은 뒤 같은 키로 다시 보내면 새 요청으로 처리되고, 발송이면 크레딧도 다시 차감됩니다. 단, 접수됐는지 알 수 없는 개인화 즉시 발송의 `500`은 위 표처럼 먼저 확인합니다.
- `500`을 받은 개인화 즉시 발송을 다시 보낼 때는 **같은 키**를 쓰세요. 새 키로 보내면 처음 요청과 별개로 처리돼, 처음 요청이 접수됐던 경우 푸시가 두 번 나갈 수 있습니다.

:::

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## ID 형식 {#v3-ids}

V3 API가 돌려주는 ID는 접두사와 26자 문자열로 이뤄집니다.

| **ID**           | **형식**      | **예시**                         |
| ---------------- | ------------- | -------------------------------- |
| `notificationId` | `ntf_` + 26자 | `ntf_01JFA8QZ3K7W5V2H9G4M1N8B6C` |
| `scheduleId`     | `sch_` + 26자 | `sch_01JFA8R0D2M2X9TB4N6CZP1R5S` |
| `templateId`     | `tpl_` + 26자 | `tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN` |

- ID는 **대소문자를 구분**합니다. 받은 값을 그대로 저장해 쓰세요.
- 경로에 넣은 ID의 형식이 틀리면 형식 에러(400)가 아니라 **찾을 수 없음(404)** 으로 응답합니다.
- ID는 만든 순서대로 정렬됩니다. 목록 API의 "최신순"은 만든 순서의 역순입니다.

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 시각 형식 {#v3-time}

- **응답**: 모든 시각을 한국 시간(KST) 초 단위로 돌려줍니다. 형식은 `YYYY-MM-DDTHH:mm:ss+09:00`입니다. (예: `2026-12-24T09:00:00+09:00`)
- **요청** (`options.scheduleTime`): `YYYY-MM-DDTHH:mm` 뒤에 초(`:ss`)와 오프셋(`+09:00`, `Z` 등)을 붙일 수 있습니다. 오프셋이 없으면 **한국 시간**으로 봅니다.
  - 예: `2026-12-24T09:00`, `2026-12-24T09:00+09:00`, `2026-12-24T00:00Z` (셋 다 같은 시각)
  - 자세한 규칙은 [SendOptions](./notifications.endpoints#v3-send-options-definition)를 참고하세요.

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 크레딧 차감과 환급 {#v3-credits}

V3 발송은 크레딧을 차감합니다. 크레딧 단가는 [요금제 페이지](https://nachocode.io/pricing?utm_source=docs&utm_medium=documentation&utm_campaign=devguide)에서 확인하세요.

### 차감 시점과 단위 {#v3-credits-deduction}

- **요청을 받을 때** 차감합니다. 예약도 실제 발송 시각이 아니라 **예약을 만들 때** 차감합니다.
- 차감에 실패하면(크레딧 부족 등) 발송·예약이 만들어지지 않습니다.

| **발송 대상**                | **차감 단위**                                                                                                    |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 개인화 (`INLINE_USER_IDS`)   | **유저 1명당**. 중복을 뺀 `userIds` 수만큼 차감합니다. 토큰이 없는 유저, 마케팅 동의로 걸러진 유저도 포함합니다. |
| 나쵸토픽 (`NACHO_TOPIC`)     | **요청 1건당**                                                                                                   |
| 커스텀 토픽 (`CUSTOM_TOPIC`) | **요청 1건당**                                                                                                   |

### 자동충전을 켠 앱 {#v3-credits-auto-top-up}

자동충전을 켠 앱은 잔액이 모자라도 발송을 접수합니다. 남은 잔액을 먼저 차감하고, 모자란 크레딧은 자동충전 결제가 끝난 뒤 차감합니다.
다만 아래 경우에는 `402`로 거절합니다.

- 결제를 기다리는 크레딧이 한도(자동충전 1회 충전량)에 닿은 경우: `ERR-AB-NTF-18`
- 결제를 기다리는 요청이 너무 많은 경우: `ERR-AB-NTF-19`
- 이전 자동충전 결제가 실패해 잔액을 넘는 발송이 정지된 경우: `ERR-AB-NTF-20` (남은 잔액 안에서는 계속 보낼 수 있습니다)

### 환급 {#v3-credits-refund}

아래 경우에는 차감한 크레딧을 돌려줍니다. 같은 차감은 한 번만 돌려줍니다.

- 요청 **전체**가 발송되지 못한 경우
  - 개인화 즉시 발송을 접수하지 못한 것이 확인된 경우 (`500` 에러 응답)
    - 접수됐는지 알 수 없는 `500`은 같은 [멱등 키](#v3-idempotency)로 다시 보내 접수되지 않은 것이 확인되면 돌려줍니다.
  - 토픽 즉시 발송을 FCM이 거부한 경우 (`502 ERR-AB-NTF-14`)
  - 개인화 발송이 FCM·APNs 장애로 한 건도 나가지 못한 경우
- 예약을 [취소](./schedules.endpoints#delete-v3-schedule)한 경우 (대시보드에서 취소한 경우 포함)
- 예약이 발송되지 못하고 실패로 끝난 경우

아래 경우에는 돌려주지 않습니다.

- 일부 유저에게만 발송에 실패한 경우
- 만료·삭제된 토큰처럼 기기 쪽 사유로 발송에 실패한 유저 (모든 유저가 이 사유로 실패한 경우 포함)
- 토큰이 없는 유저, 마케팅 동의로 걸러진 유저 (모든 유저에게 토큰이 없어 한 건도 나가지 않은 경우 포함)

### 크레딧 관련 에러 {#v3-credits-errors}

크레딧이 모자라 거절할 때는 에러 응답에 `credits` 객체를 함께 돌려줍니다.

```json
{
  "statusCode": 402,
  "path": "/api/push/v3/notifications",
  "code": "ERR-AB-NTF-15",
  "message": "Not enough credits to send this notification.",
  "credits": {
    "balance": 120,
    "required": 500
  }
}
```

| **Properties**    | **Type**           | **Description**                                                                                                                                            |
| ----------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `balance`         | `number`           | 지금 쓸 수 있는 크레딧 잔액                                                                                                                                |
| `required`        | `number` \| `null` | 이 요청에 필요한 크레딧. 알 수 없으면 `null`                                                                                                               |
| `deferredPending` | `number`           | (선택) 자동충전 결제를 기다리는 크레딧. 자동충전 관련 거절(`ERR-AB-NTF-18`~`20`)에서 함께 올 수 있습니다.                                                  |
| `deferredLimit`   | `number`           | (선택) 결제를 기다릴 수 있는 크레딧 한도. 자동충전 관련 거절(`ERR-AB-NTF-18`~`20`)에서 함께 올 수 있습니다.                                                |
| `blockReason`     | `string`           | (선택) 잔액을 넘는 발송이 정지된 사유 (`ERR-AB-NTF-20`)<br/>- `waiver`: 크레딧을 충전하면 풀립니다.<br/>- `repeated_waiver`: 고객센터에 문의해야 풀립니다. |

크레딧 관련 에러 코드 전체는 [발송 API 에러 코드](./notifications.endpoints#post-v3-notifications-response)를 참고하세요.

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## 에러 응답 {#v3-error-response}

### 형식 {#v3-error-response-format}

V3 API의 에러 응답은 기존 API와 같은 4개 필드에, 경우에 따라 필드가 더 붙습니다.

| **Properties**   | **Type**                               | **Description**                                                                                        |
| ---------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `statusCode`     | `number`                               | HTTP 상태 코드                                                                                         |
| `path`           | `string`                               | 요청 경로 (쿼리 문자열 포함)                                                                           |
| `code`           | `string`                               | 에러 코드                                                                                              |
| `message`        | `string`                               | 에러 메시지                                                                                            |
| `field`          | `string`                               | (선택) 문제가 된 필드 경로. 점으로 이어 씁니다. (예: `audienceConfig.userIds`, `options.scheduleTime`) |
| `notificationId` | `string`                               | (선택) 발송 기록을 만든 뒤에 난 에러에서, 그 발송의 ID                                                 |
| `credits`        | [`CreditShortage`](#v3-credits-errors) | (선택) 크레딧이 모자라 거절한 경우의 잔액 정보                                                         |

```json
{
  "statusCode": 400,
  "path": "/api/push/v3/notifications",
  "code": "ERR-AB-V3C-01",
  "message": "userIds must contain at least 1 elements",
  "field": "audienceConfig.userIds"
}
```

- 검증 에러는 **첫 번째 위반 하나만** 돌려줍니다. 고친 뒤 다시 보내면 다음 위반이 있을 경우 그것을 돌려줍니다.
- 정의되지 않은 필드를 보내면 `400 ERR-AB-V3C-01`입니다. 중첩 객체 안의 필드도 같습니다.
- 필드 값으로 `null`을 보내지 마세요. 값을 지정하지 않으려면 필드를 빼고 보내세요.
- `5xx` 응답은 일시적인 서버 오류입니다. `code` 값은 경우에 따라 다를 수 있으니 `statusCode`로 판단하고, 잠시 뒤 다시 시도하세요. 발송 요청을 다시 보낼 때는 [멱등 키](#v3-idempotency)를 쓰면 중복 발송을 막을 수 있습니다.

<br/>

### 공통 에러 코드 {#v3-common-error-code}

모든 V3 엔드포인트에서 받을 수 있는 에러 코드입니다. 엔드포인트별 에러 코드는 각 엔드포인트 문서에 있습니다.
아래에 명세되지 않은 에러 코드를 받으면 nachocode로 문의해 주세요.

| **ErrorCode** | **StatusCode** | **Message**                                                                                                                                         | **Description**                                                                          |
| ------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| ERR-AB-V3C-01 | 400            | <span style={{fontSize: "13px"}}>(위반한 규칙에 따라 다름)</span>                                                                                   | 요청 본문·쿼리 검증 실패. `field`에 필드 경로가 있습니다.                                |
| ERR-AB-V3C-02 | 429            | <span style={{fontSize: "13px"}}>Too many requests for this API key. Please retry after the time given in the Retry-After header.</span>            | 요청 한도 초과                                                                           |
| ERR-AB-GRL-01 | 429            | <span style={{fontSize: "13px"}}>Too many requests from this IP address. Please retry after the time given in the Retry-After header.</span>        | IP 주소별 요청 한도 초과                                                                 |
| ERR-AB-IDM-01 | 400            | <span style={{fontSize: "13px"}}>Idempotency-Key header must be a single value of 1 to 255 visible ASCII characters without spaces.</span>          | 멱등 키 형식 오류 (POST 발송·템플릿 생성)                                                |
| ERR-AB-IDM-02 | 409            | <span style={{fontSize: "13px"}}>This Idempotency-Key was already used with a different request body. Use a new key for a different request.</span> | 같은 멱등 키를 다른 본문에 사용                                                          |
| ERR-AB-IDM-03 | 409            | <span style={{fontSize: "13px"}}>A request with this Idempotency-Key is still being processed. Please retry later.</span>                           | 같은 멱등 키의 처음 요청이 아직 처리 중이거나, 처음 요청이 접수됐는지 아직 확인하지 못함 |
| ERR-AB-AGK-11 | 400            | <span style={{fontSize: "13px"}}>Api key not found.</span>                                                                                          | API Key가 전달되지 않음                                                                  |
| ERR-AB-AGK-12 | 400            | <span style={{fontSize: "13px"}}>Invalid api key type</span>                                                                                        | 유효하지 않은 API Key                                                                    |
| ERR-AB-SGK-11 | 400            | <span style={{fontSize: "13px"}}>Secret key not found.</span>                                                                                       | Secret Key가 전달되지 않음                                                               |
| ERR-AB-SGK-13 | 401            | <span style={{fontSize: "13px"}}>Incorrect secret key.</span>                                                                                       | 유효하지 않은 Secret Key                                                                 |
| ERR-AB-KSY-13 | 404            | <span style={{fontSize: "13px"}}>Provided key information not found. Please check your key again.</span>                                            | 유효하지 않은 API Key                                                                    |
| ERR-AB-KSY-15 | 403            | <span style={{fontSize: "13px"}}>Expired key. Please reissue the key.</span>                                                                        | 만료된 API Key. 대시보드에서 다시 발급하세요.                                            |
| ERR-AB-KSY-16 | 401            | <span style={{fontSize: "13px"}}>The app or user is not eligible to use the key.</span>                                                             | 키를 사용할 수 없는 앱 또는 계정                                                         |
