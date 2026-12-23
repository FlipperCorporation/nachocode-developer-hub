---
sidebar_label: 예약 조회, 취소
pagination_label: 푸시 알림 V3 예약 조회, 취소
description: nachocode 푸시 알림 V3 API로 만든 예약 푸시를 조회하고 취소하는 엔드포인트의 요청과 응답 구조, 에러 케이스를 안내합니다.
keywords:
  [
    푸시 알림 V3,
    예약 푸시,
    스케줄 푸시,
    예약 취소,
    예약 조회,
    푸시 예약 관리,
    나쵸코드 푸시,
    nachocode 푸시,
    푸시 API,
  ]
image: /img/docs/thumbnails/API/push.png
---

# 푸시 알림 V3 예약 API Endpoints

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/API/push.png'/>

> 🔔 **최신화 일자:** 2026-12-18

<!-- 2026-12-18 최초 생성 / 푸시 알림 V3 예약 조회·취소 API -->

<br/>

[발송 API](./notifications.endpoints#post-v3-notifications)에 `options.scheduleTime`을 넣어 만든 예약을 조회하고 취소합니다.

이 문서에서는 **API 사용법**, **요청/응답 형식**, **에러 케이스** 등을 다룹니다.
인증, 요청 한도, ID 형식 같은 공통 규칙은 [V3 개요](./intro)를 먼저 확인하세요.

:::info 조회 범위

V3 API로 만든 예약만 조회·취소할 수 있습니다. V2 API나 대시보드에서 만든 예약은 이 API로 조회되지 않습니다.

:::

## **[GET] `/api/push/v3/schedules`** {#get-v3-schedules}

### 설명 {#get-v3-schedules-summary}

- 예약 목록을 **최근에 만든 순서**로 돌려줍니다. 예약 시각 순서가 아닙니다.
- 한 번에 최대 100개씩 가져오고, 다음 페이지는 응답의 `nextCursor`로 가져옵니다.
- `status`로 상태를 골라 조회할 수 있습니다.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#get-v3-schedules-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Query Parameter**

  | **Parameter** | **Type** | **Required** | **Constraints**                                                    | **Description**                                                   |
  | ------------- | -------- | ------------ | ------------------------------------------------------------------ | ----------------------------------------------------------------- |
  | limit         | `number` |              | 1~100 사이의 정수 (기본 20)                                        | 한 페이지에 가져올 개수                                           |
  | cursor        | `string` |              | 앞 페이지 응답의 `nextCursor` 값                                   | 다음 페이지를 가져올 위치. 없으면 첫 페이지                       |
  | status        | `string` |              | `pending` \| `processing` \| `completed` \| `failed` \| `canceled` | 이 상태의 예약만 조회 ([상태 값](#v3-schedule-status-definition)) |

  <br/>

  \* _정의되지 않은 쿼리 파라미터를 보내면 `400 ERR-AB-V3C-01`입니다._

- **Example**

  ```bash
  curl -X GET "https://app.nachocode.io/api/push/v3/schedules?status=pending&limit=20" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE"
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#get-v3-schedules-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type**                                | **Description**                                          |
    | -------------- | --------------------------------------- | -------------------------------------------------------- |
    | data           | [`Schedule[]`](#v3-schedule-definition) | 예약 목록                                                |
    | nextCursor     | `string` \| `null`                      | 다음 페이지를 가져올 `cursor` 값. 마지막 페이지면 `null` |

  - **Example**

    ```json
    {
      "data": [
        {
          "scheduleId": "sch_01JFA8R0D2M2X9TB4N6CZP1R5S",
          "status": "pending",
          "scheduledTime": "2026-12-24T10:00:00+09:00",
          "audienceType": "NACHO_TOPIC",
          "target": "USERS",
          "notificationId": null,
          "createdAt": "2026-12-18T14:00:00+09:00"
        },
        {
          "scheduleId": "sch_01JFA7MZ4B8V3N2C1X9K6H5G4F",
          "status": "pending",
          "scheduledTime": "2026-12-20T09:00:00+09:00",
          "audienceType": "INLINE_USER_IDS",
          "userCount": 120,
          "notificationId": null,
          "createdAt": "2026-12-18T13:20:00+09:00"
        }
      ],
      "nextCursor": "sch_01JFA7MZ4B8V3N2C1X9K6H5G4F"
    }
    ```

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **[GET] `/api/push/v3/schedules/{scheduleId}`** {#get-v3-schedule}

### 설명 {#get-v3-schedule-summary}

- 발송 API가 돌려준 `scheduleId`로 예약 하나를 조회합니다.
- 예약한 발송이 시작되면 `notificationId`가 채워집니다. 이 값으로 [발송 결과](./notifications.endpoints#get-v3-notification)를 조회할 수 있습니다.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#get-v3-schedule-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Path Parameter**

  | **Parameter** | **Type** | **Required** | **Description**         |
  | ------------- | -------- | ------------ | ----------------------- |
  | scheduleId    | `string` | ✔            | 예약 ID (`sch_`로 시작) |

- **Example**

  ```bash
  curl -X GET "https://app.nachocode.io/api/push/v3/schedules/sch_01JFA8R0D2M2X9TB4N6CZP1R5S" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE"
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#get-v3-schedule-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type**                              | **Description**           |
    | -------------- | ------------------------------------- | ------------------------- |
    | status         | `number`                              | HTTP 응답 상태 코드 (200) |
    | response       | [`Schedule`](#v3-schedule-definition) | 예약 정보                 |

  - **Example**

    ```json
    {
      "scheduleId": "sch_01JFA8R0D2M2X9TB4N6CZP1R5S",
      "status": "completed",
      "scheduledTime": "2026-12-24T10:00:00+09:00",
      "audienceType": "NACHO_TOPIC",
      "target": "USERS",
      "notificationId": "ntf_01JFA8QZ3K7W5V2H9G4M1N8B6C",
      "createdAt": "2026-12-18T14:00:00+09:00"
    }
    ```

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**           | **Description**                                                       |
    | ------------- | --------------- | --------------------- | --------------------------------------------------------------------- |
    | ERR-AB-SCH-01 | 404             | `Schedule not found.` | 없거나 다른 앱의 예약, V3 API로 만들지 않은 예약, 또는 형식이 틀린 ID |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **[DELETE] `/api/push/v3/schedules/{scheduleId}`** {#delete-v3-schedule}

### 설명 {#delete-v3-schedule-summary}

- 예약 하나를 취소하고, 예약을 만들 때 차감한 크레딧을 돌려줍니다.
- `pending` 상태이고 예약 시각까지 **60초 이상** 남은 예약만 취소할 수 있습니다.
- 이미 취소된 예약(대시보드에서 취소한 예약 포함)을 다시 취소하면 같은 성공 응답을 돌려줍니다. 크레딧은 한 번만 돌려줍니다.

:::warning requestGroupId로 묶인 예약

이 API는 `scheduleId`로 지정한 **예약 하나만** 취소합니다.
반면 **대시보드에서 예약을 취소하면 같은 `requestGroupId`를 가진 예약이 함께 취소**됩니다. 이때도 취소된 예약마다 크레딧을 돌려줍니다.

:::

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#delete-v3-schedule-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Path Parameter**

  | **Parameter** | **Type** | **Required** | **Description**         |
  | ------------- | -------- | ------------ | ----------------------- |
  | scheduleId    | `string` | ✔            | 예약 ID (`sch_`로 시작) |

- **Example**

  ```bash
  curl -X DELETE "https://app.nachocode.io/api/push/v3/schedules/sch_01JFA8R0D2M2X9TB4N6CZP1R5S" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE"
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#delete-v3-schedule-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type** | **Description** |
    | -------------- | -------- | --------------- |
    | scheduleId     | `string` | 취소한 예약 ID  |
    | status         | `string` | 항상 `canceled` |

  - **Example**

    ```json
    { "scheduleId": "sch_01JFA8R0D2M2X9TB4N6CZP1R5S", "status": "canceled" }
    ```

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**                                                                                                                   | **Description**                                                          |
    | ------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
    | ERR-AB-SCH-01 | 404             | `Schedule not found.`                                                                                                         | 없거나 다른 앱의 예약, V3 API로 만들지 않은 예약, 또는 형식이 틀린 ID    |
    | ERR-AB-SCH-02 | 409             | `This schedule can no longer be canceled. Only pending schedules can be canceled until 60 seconds before the scheduled time.` | 이미 발송을 시작했거나 끝난 예약, 또는 예약 시각까지 60초 미만 남은 예약 |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **상수 및 객체 상세 설명**

### Schedule {#v3-schedule-definition}

예약 정보입니다. 시각은 모두 `YYYY-MM-DDTHH:mm:ss+09:00` 형식입니다. 예약 내용(제목 등)은 돌려주지 않습니다.

- **Property**

  | **Properties** | **Type**           | **Description**                                                       |
  | -------------- | ------------------ | --------------------------------------------------------------------- |
  | scheduleId     | `string`           | 예약 ID                                                               |
  | status         | `string`           | 예약 상태 ([상태 값](#v3-schedule-status-definition))                 |
  | scheduledTime  | `string`           | 예약 시각                                                             |
  | audienceType   | `string`           | 발송 대상 유형 (`INLINE_USER_IDS` \| `NACHO_TOPIC` \| `CUSTOM_TOPIC`) |
  | userCount      | `number`           | (`INLINE_USER_IDS`만) 받을 유저 수 (중복 제외)                        |
  | target         | `string`           | (`NACHO_TOPIC`만) 나쵸토픽 대상                                       |
  | topicName      | `string`           | (`CUSTOM_TOPIC`만) 커스텀 토픽 이름. 토픽을 삭제했으면 빠집니다.      |
  | notificationId | `string` \| `null` | 예약한 발송이 시작된 뒤의 발송 ID. 시작 전이면 `null`                 |
  | createdAt      | `string`           | 예약을 만든 시각                                                      |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### 예약 상태 값 {#v3-schedule-status-definition}

| **status**   | **Description**                                                                                                                                 |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `pending`    | 예약 시각을 기다리고 있습니다. 예약 시각 60초 전까지 취소할 수 있습니다.                                                                        |
| `processing` | 예약한 발송을 처리하고 있습니다.                                                                                                                |
| `completed`  | 예약한 발송을 시작했습니다. 유저·기기별 전달 결과는 `notificationId`로 [발송 결과](./notifications.endpoints#get-v3-notification)를 조회하세요. |
| `failed`     | 발송하지 못하고 끝났습니다. 예약을 만들 때 차감한 크레딧을 돌려줍니다.                                                                          |
| `canceled`   | 취소된 예약입니다. API와 대시보드에서 취소한 예약을 모두 포함합니다.                                                                            |
