---
sidebar_label: 발송, 발송 결과 조회
pagination_label: 푸시 알림 V3 발송, 발송 결과 조회
description: nachocode 푸시 알림 V3 API의 발송 엔드포인트와 발송 결과 조회 엔드포인트의 요청과 응답 구조, 변수 치환, 마케팅 푸시, 에러 케이스를 안내합니다.
keywords:
  [
    푸시 알림 V3,
    푸시 발송 API,
    개인화 푸시,
    토픽 푸시,
    나쵸토픽,
    커스텀 토픽,
    예약 푸시,
    푸시 변수,
    푸시 템플릿,
    마케팅 푸시,
    발송 결과,
    나쵸코드 푸시,
    nachocode 푸시,
    푸시 API,
  ]
image: /img/docs/thumbnails/API/push.png
---

# 푸시 알림 V3 발송 API Endpoints

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/API/push.png'/>

> 🔔 **최신화 일자:** 2026-12-21

<!-- 2026-12-18 최초 생성 / 푸시 알림 V3 발송·발송 결과 조회 API -->
<!-- 2026-12-21 발송 결과 집계(sentUsers·failedUsers·subscribedTokens) 기준, 마케팅 푸시 야간 판정 시점(즉시 발송 포함) 명확화 -->

<br/>

푸시 알림 V3 발송 API는 개인화 푸시, 나쵸토픽 푸시, 커스텀 토픽 푸시를 하나의 엔드포인트로 보내고, 발송 결과를 ID로 조회합니다.

이 문서에서는 **API 사용법**, **요청/응답 형식**, **에러 케이스** 등을 다룹니다.
인증, 요청 한도, 멱등 키, 크레딧 같은 공통 규칙은 [V3 개요](./intro)를 먼저 확인하세요.

## **[POST] `/api/push/v3/notifications`** {#post-v3-notifications}

### 설명 {#post-v3-notifications-summary}

- 푸시를 바로 보내거나 예약합니다. `options.scheduleTime`이 있으면 예약, 없으면 즉시 발송입니다.
- 발송 대상은 [`audienceConfig.type`](#v3-audience-config-definition)으로 고릅니다.
  - `INLINE_USER_IDS`: 유저 ID 목록 (요청당 최대 200명)
  - `NACHO_TOPIC`: nachocode가 관리하는 나쵸토픽 (전체·회원·게스트)
  - `CUSTOM_TOPIC`: 대시보드에 등록한 커스텀 토픽
- 내용은 [`contentConfig.type`](#v3-content-config-definition)으로 고릅니다.
  - `INLINE_MESSAGE`: 요청에 제목·내용을 직접 넣습니다.
  - `TEMPLATE_ID`: [템플릿 API](./push-templates.endpoints)로 만든 템플릿을 씁니다.
- 제목·내용·링크·이미지 URL에 [변수](#v3-variables-definition)를 넣어 유저마다 다른 메시지를 보낼 수 있습니다.
- 요청을 받을 때 크레딧을 차감합니다. 개인화는 **유저 1명당**, 토픽은 **요청 1건당** 차감합니다. ([크레딧 차감과 환급](./intro#v3-credits))

:::info 응답 코드가 다른 이유

- **개인화 즉시 발송**은 요청을 접수한 뒤 차례로 보내므로 `202 Accepted`를 돌려줍니다. 처리 결과는 [발송 결과 조회](#get-v3-notification)로 확인하세요.
- **토픽 즉시 발송**은 FCM에 보낸 뒤 응답하므로 `200 OK`를 돌려줍니다.
- **예약**은 대상과 상관없이 `202 Accepted`와 `scheduleId`를 돌려줍니다.

:::

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#post-v3-notifications-request}

- **Header**

  | **Parameter**   | **Type** | **Required** | **Description**                                           |
  | --------------- | -------- | ------------ | --------------------------------------------------------- |
  | x-api-key       | `string` | ✔            | API 키                                                    |
  | x-secret-key    | `string` | ✔            | Secret 키                                                 |
  | Idempotency-Key | `string` |              | 중복 발송 방지용 멱등 키 ([상세](./intro#v3-idempotency)) |

- **Body**

  | **Parameter**  | **Type**                                           | **Required** | **Description**               |
  | -------------- | -------------------------------------------------- | ------------ | ----------------------------- |
  | audienceConfig | [`AudienceConfig`](#v3-audience-config-definition) | ✔            | 발송 대상                     |
  | contentConfig  | [`ContentConfig`](#v3-content-config-definition)   | ✔            | 발송 내용                     |
  | variableConfig | [`VariableConfig`](#v3-variable-config-definition) |              | 변수 값 (내용에 변수를 쓸 때) |
  | options        | [`SendOptions`](#v3-send-options-definition)       |              | 예약·마케팅·표시 옵션         |

  <br/>

  \* _`type` 값(`INLINE_USER_IDS`, `INLINE_MESSAGE` 등)은 대소문자를 구분하지 않습니다._<br/>
  \* _발송 대상·내용 유형과 맞지 않는 필드를 보내면 `400 ERR-AB-NTF-01`입니다. 예를 들어 `NACHO_TOPIC`에 `userIds`를 함께 보내면 거절합니다._

- **Example**

  - 개인화 즉시 발송 (변수 사용)

    ```bash
    curl -X POST "https://app.nachocode.io/api/push/v3/notifications" \
      -H "Content-Type: application/json" \
      -H "x-api-key: API_KEY_VALUE" \
      -H "x-secret-key: SECRET_KEY_VALUE" \
      -H "Idempotency-Key: 5f0c2a1e-8d4b-4c3a-9e7f-1b2c3d4e5f60" \
      -d '{
        "audienceConfig": {
          "type": "INLINE_USER_IDS",
          "userIds": ["USER_ID_1", "USER_ID_2"]
        },
        "contentConfig": {
          "type": "INLINE_MESSAGE",
          "contents": {
            "title": "${{name}}님, 주문하신 상품이 출발했어요",
            "content": "주문번호 ${{orderNo}} 배송을 시작했습니다.",
            "linkURL": "https://SERVICE_DOMAIN/orders/${{orderNo}}"
          }
        },
        "variableConfig": {
          "valuesByUser": {
            "USER_ID_1": { "name": "나쵸", "orderNo": "A-1001" },
            "USER_ID_2": { "orderNo": "A-1002" }
          },
          "fallbacks": { "name": "고객" }
        },
        "options": {
          "requestGroupId": "ORDER_2026_12",
          "isUsingBadge": true
        }
      }'
    ```

    `USER_ID_2`에는 `name` 값이 없으므로 fallback인 `고객`으로 채워 "고객님, 주문하신 상품이 출발했어요"를 보냅니다.

  - 나쵸토픽 마케팅 푸시 예약

    ```bash
    curl -X POST "https://app.nachocode.io/api/push/v3/notifications" \
      -H "Content-Type: application/json" \
      -H "x-api-key: API_KEY_VALUE" \
      -H "x-secret-key: SECRET_KEY_VALUE" \
      -d '{
        "audienceConfig": { "type": "NACHO_TOPIC", "target": "USERS" },
        "contentConfig": {
          "type": "INLINE_MESSAGE",
          "contents": {
            "title": "(광고) 연말 할인 이벤트",
            "content": "지금 앱에서 확인하세요.",
            "linkURL": "https://SERVICE_DOMAIN/event"
          }
        },
        "options": {
          "isMarketingPush": true,
          "scheduleTime": "2026-12-24T10:00"
        }
      }'
    ```

  - 커스텀 토픽 템플릿 발송

    ```bash
    curl -X POST "https://app.nachocode.io/api/push/v3/notifications" \
      -H "Content-Type: application/json" \
      -H "x-api-key: API_KEY_VALUE" \
      -H "x-secret-key: SECRET_KEY_VALUE" \
      -d '{
        "audienceConfig": { "type": "CUSTOM_TOPIC", "topicName": "TOPIC_EVENT_AD" },
        "contentConfig": {
          "type": "TEMPLATE_ID",
          "templateId": "tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN"
        }
      }'
    ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#post-v3-notifications-response}

- **Success Response**

  - **Property**

    | **Case**         | **Status Code** | **Properties**              | **Description**                                          |
    | ---------------- | --------------- | --------------------------- | -------------------------------------------------------- |
    | 개인화 즉시 발송 | 202             | `notificationId` (`string`) | 발송을 접수했습니다. 결과는 발송 결과 조회로 확인합니다. |
    | 토픽 즉시 발송   | 200             | `notificationId` (`string`) | FCM에 발송을 마쳤습니다.                                 |
    | 예약 (모든 대상) | 202             | `scheduleId` (`string`)     | 예약을 만들었습니다. 예약 API로 조회·취소합니다.         |

  - **Example**

    ```json
    { "notificationId": "ntf_01JFA8QZ3K7W5V2H9G4M1N8B6C" }
    ```

    ```json
    { "scheduleId": "sch_01JFA8R0D2M2X9TB4N6CZP1R5S" }
    ```

  \* _[멱등 키](./intro#v3-idempotency)로 같은 요청을 다시 보내면 처음 응답과 같은 상태 코드·본문을 돌려주고, `Idempotent-Replayed: true` 헤더를 붙입니다._

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**                                                                                                                             | **Description**                                                                                   |
    | ------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
    | ERR-AB-V3C-01 | 400             | `options.scheduleTime must be at least 60 seconds after now.` 외 검증 메시지                                                            | 요청 본문 검증 실패. `field`에 필드 경로가 있습니다.                                              |
    | ERR-AB-NTF-01 | 400             | `<field> is not allowed when <audienceConfig.type 또는 contentConfig.type> is '<TYPE>'.`                                                | 발송 대상·내용 유형과 맞지 않는 필드                                                              |
    | ERR-AB-NTF-02 | 400             | `<field>: <원인>`                                                                                                                       | 변수 표기 오류 (ex. 닫히지 않은 `${{`) ([변수](#v3-variables-definition))                         |
    | ERR-AB-NTF-03 | 400             | `Neither a value nor a fallback was given for the variable '<name>'. ...`                                                               | 변수 값과 fallback이 모두 없음. 토픽 발송은 모든 변수에 fallback이 있어야 합니다.                 |
    | ERR-AB-NTF-04 | 400             | `variableConfig.valuesByUser has a user that is not in audienceConfig.userIds. (userId: <userId>)`                                      | `valuesByUser`에 `userIds`에 없는 유저가 있음                                                     |
    | ERR-AB-NTF-05 | 400             | `variableConfig.fallbacks is not allowed for template notifications. The fallbacks registered in the template are used.`                | 템플릿 발송에 `variableConfig.fallbacks`를 보냄. 템플릿에 등록한 fallback을 씁니다.               |
    | ERR-AB-NTF-06 | 400             | `The message is <N> bytes after the variables are filled in, which is over the FCM limit of 4096 bytes.`                                | 변수를 채운 메시지가 FCM 크기 한도(4KB)를 넘음                                                    |
    | ERR-AB-NTF-07 | 400             | `The title is longer than 100 characters after the variables are filled in.`                                                            | 변수를 채운 제목이 100자를 넘음                                                                   |
    | ERR-AB-NTF-08 | 400             | `Marketing push is turned off for this app. Turn it on in the dashboard before sending marketing notifications.`                        | 대시보드에서 마케팅 푸시를 꺼 둔 앱에 `isMarketingPush: true`를 보냄                              |
    | ERR-AB-NTF-09 | 400             | `Topic names ending with '_SANDBOX' are reserved for sandbox delivery.`                                                                 | `_SANDBOX`로 끝나는 커스텀 토픽 이름은 쓸 수 없음                                                 |
    | ERR-AB-NTF-10 | 404             | `Template not found. Deleted, inactive or campaign-only templates cannot be used.`                                                      | 없거나 삭제·비활성 상태인 템플릿                                                                  |
    | ERR-AB-NTF-11 | 404             | `Custom topic not found or inactive. (topicName: <topicName>)`                                                                          | 대시보드에 없거나 비활성 상태인 커스텀 토픽                                                       |
    | ERR-AB-V3C-03 | 422             | `Push is not set up for this app. Register the FCM service account in the dashboard first.`                                             | 푸시 설정 전인 앱 (FCM 서비스 계정 미등록)                                                        |
    | ERR-AB-NTF-13 | 422             | `The app's FCM service account is invalid. Upload a valid service account file in the dashboard.`                                       | 유효하지 않은 FCM 서비스 계정                                                                     |
    | ERR-AB-NTF-15 | 402             | `Not enough credits to send this notification.`                                                                                         | 크레딧 부족 ([크레딧 관련 에러](./intro#v3-credits-errors))                                       |
    | ERR-AB-NTF-16 | 402             | `Sending is blocked for this app. Please check the billing status in the dashboard.`                                                    | 결제 상태 때문에 발송이 차단됨. 대시보드에서 결제 상태를 확인하세요.                              |
    | ERR-AB-NTF-18 | 402             | `Not enough credits. The credits waiting for the auto top-up payment have reached the limit. ...`                                       | 자동충전 결제를 기다리는 크레딧이 한도에 닿음. 자동충전이 끝난 뒤 다시 요청하세요.                |
    | ERR-AB-NTF-19 | 402             | `Not enough credits. Too many requests are waiting for the auto top-up payment. ...`                                                    | 자동충전 결제를 기다리는 요청이 너무 많음. 자동충전이 끝난 뒤 다시 요청하세요.                    |
    | ERR-AB-NTF-20 | 402             | `Not enough credits. Sending beyond the balance is suspended for this app because ... You can still send within the remaining balance.` | 이전 자동충전 결제가 완료되지 않아 잔액을 넘는 발송이 정지됨. `credits.blockReason`을 확인하세요. |
    | ERR-AB-NTF-14 | 502             | `FCM could not accept the notification. Please retry later.` 또는 `FCM rejected the notification. (<FCM 에러 코드>: <FCM 메시지>)`      | 토픽 즉시 발송을 FCM이 받지 않음. 응답에 `notificationId`가 있고, 차감한 크레딧은 돌려줍니다.     |

  - 에러 확인 순서

    여러 문제가 함께 있으면 먼저 확인한 에러 하나만 돌려줍니다. 확인 순서는 아래와 같습니다.

    1. IP 주소별 요청 한도 → 인증 → API Key 요청 한도 (`429`)
    2. 본문 검증 (`ERR-AB-V3C-01`) → 멱등 키 (`ERR-AB-IDM-*`)
    3. 필드 조합, 예약 시각, 마케팅 푸시 설정, 푸시 설정, 템플릿·커스텀 토픽, 변수 (`400`, `404`, `422`)
    4. 크레딧 (`402`)
    5. FCM 발송 (`502`, 토픽 즉시 발송만)

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **[GET] `/api/push/v3/notifications/{notificationId}`** {#get-v3-notification}

### 설명 {#get-v3-notification-summary}

- 발송 API가 돌려준 `notificationId`로 발송 상태와 집계를 조회합니다.
- V3 API로 만든 발송만 조회할 수 있습니다. 예약에서 나온 발송도 포함합니다.
  - 예약에서 나온 발송의 `notificationId`는 [예약 조회](./schedules.endpoints#get-v3-schedule) 응답에서 확인할 수 있습니다.
- 발송하지 못한 유저 목록은 돌려주지 않습니다. 개인화 발송에서 토큰이 없거나 만료되어 받지 못한 유저는 [전송불가 유저 웹훅](/docs/guide/webhook/personal-push/unavailable-users)으로 확인하세요.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#get-v3-notification-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Path Parameter**

  | **Parameter**  | **Type** | **Required** | **Description**         |
  | -------------- | -------- | ------------ | ----------------------- |
  | notificationId | `string` | ✔            | 발송 ID (`ntf_`로 시작) |

- **Example**

  ```bash
  curl -X GET "https://app.nachocode.io/api/push/v3/notifications/ntf_01JFA8QZ3K7W5V2H9G4M1N8B6C" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE"
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#get-v3-notification-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type**                                             | **Description**           |
    | -------------- | ---------------------------------------------------- | ------------------------- |
    | status         | `number`                                             | HTTP 응답 상태 코드 (200) |
    | response       | [`Notification`](#v3-notification-result-definition) | 발송 상태와 집계          |

  - **Example**

    ```json
    {
      "notificationId": "ntf_01JFA8QZ3K7W5V2H9G4M1N8B6C",
      "scheduleId": null,
      "audienceType": "INLINE_USER_IDS",
      "status": "completed",
      "requestedAt": "2026-12-18T14:00:00+09:00",
      "sentAt": "2026-12-18T14:00:02+09:00",
      "isSandboxPush": false,
      "isMarketingPush": false,
      "counts": {
        "requestedUsers": 2,
        "tokenNotFoundUsers": 0,
        "sentUsers": 2,
        "failedUsers": 0
      }
    }
    ```

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**               | **Description**                            |
    | ------------- | --------------- | ------------------------- | ------------------------------------------ |
    | ERR-AB-NTF-12 | 404             | `Notification not found.` | 없거나 다른 앱의 발송, 또는 형식이 틀린 ID |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **상수 및 객체 상세 설명**

### AudienceConfig {#v3-audience-config-definition}

발송 대상입니다. `type`에 따라 함께 보내야 하는 필드가 다릅니다.

- **Property**

  | **Name**  | **Type**               | **Required**             | **Constraints**                                                                                                                      | **Description**   |
  | --------- | ---------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
  | type      | `string`               | ✔                        | `INLINE_USER_IDS` \| `NACHO_TOPIC` \| `CUSTOM_TOPIC`                                                                                 | 발송 대상 유형    |
  | userIds   | `(string \| number)[]` | `INLINE_USER_IDS`일 때 ✔ | - 1~200개<br/>- 원소마다 빈 문자열 불가, 255자 이하<br/>- 숫자는 문자열로 바꾸고, 중복은 빼고 보냅니다. (개수는 중복을 뺀 뒤 셉니다) | 받을 유저 ID 목록 |
  | target    | `string`               | `NACHO_TOPIC`일 때 ✔     | `ALL` \| `USERS` \| `GUESTS`                                                                                                         | 나쵸토픽 대상     |
  | topicName | `string`               | `CUSTOM_TOPIC`일 때 ✔    | - 492자 이하<br/>- 영문, 숫자, `-_.~%`만 사용<br/>- `_SANDBOX`로 끝나는 이름 불가<br/>- 대시보드에 등록한 **활성** 토픽              | 커스텀 토픽 이름  |

---

- **Detail Description**

  | **type**          | **Description**                                                                                                                                                                                                                                                                                                                               |
  | ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `INLINE_USER_IDS` | SDK의 [`setUserId()`](/docs/sdk/namespaces/user#set-user-id) 또는 [`registerPushToken()`](/docs/sdk/namespaces/push#register-push-token)으로 등록한 유저에게 보냅니다. 유저에게 등록된 **모든 푸시 토큰**(여러 기기)이 대상입니다. 유저 1명당 크레딧을 차감합니다.                                                                            |
  | `NACHO_TOPIC`     | nachocode가 앱 설치 기기를 자동으로 구독시키는 나쵸토픽으로 보냅니다.<br/>- `ALL`: 앱을 설치한 모든 기기<br/>- `USERS`: 로그인(`setUserId()`)한 회원의 기기<br/>- `GUESTS`: 로그인하지 않은 기기<br/>마케팅 푸시이면 마케팅 수신에 동의한 기기의 토픽으로 보냅니다. ([마케팅 푸시](#v3-marketing-definition)) 요청 1건당 크레딧을 차감합니다. |
  | `CUSTOM_TOPIC`    | 대시보드에 등록한 커스텀 토픽을 구독 중인 기기로 보냅니다. 구독은 [토픽 구독 API](../topic-push.endpoints#post-v2-topic-subscription) 또는 SDK로 미리 등록해야 합니다. 커스텀 토픽에는 마케팅 푸시 옵션을 쓸 수 없습니다. 요청 1건당 크레딧을 차감합니다.                                                                                     |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### ContentConfig {#v3-content-config-definition}

발송 내용입니다. 직접 넣거나 템플릿을 고릅니다.

- **Property**

  | **Name**   | **Type**                              | **Required**            | **Constraints**                                             | **Description**                                     |
  | ---------- | ------------------------------------- | ----------------------- | ----------------------------------------------------------- | --------------------------------------------------- |
  | type       | `string`                              | ✔                       | `INLINE_MESSAGE` \| `TEMPLATE_ID`                           | 내용 유형                                           |
  | contents   | [`Contents`](#v3-contents-definition) | `INLINE_MESSAGE`일 때 ✔ |                                                             | 직접 넣는 메시지                                    |
  | templateId | `string`                              | `TEMPLATE_ID`일 때 ✔    | [템플릿 API](./push-templates.endpoints)가 돌려준 `tpl_` ID | 사용할 템플릿 ID. **활성** 템플릿만 쓸 수 있습니다. |

  <br/>

  \* _템플릿 발송은 템플릿에 등록한 fallback을 씁니다. `variableConfig.fallbacks`는 보낼 수 없고, `variableConfig.valuesByUser`는 개인화 발송에서 쓸 수 있습니다._<br/>
  \* _예약은 예약을 만들 때 템플릿 내용을 복사해 둡니다. 예약 뒤에 템플릿을 수정·삭제해도 이미 만든 예약의 내용은 바뀌지 않습니다._

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### Contents {#v3-contents-definition}

직접 넣는 메시지입니다. 모든 필드에 [변수](#v3-variables-definition)를 쓸 수 있습니다.

- **Property**

  | **Name** | **Type** | **Required** | **Constraints**                                                                                                                                                                                                                                                                                                                                                                          | **Description**             |
  | -------- | -------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
  | title    | `string` | ✔            | - 빈 문자열 불가<br/>- 100자 이하 (변수를 채운 뒤에도 100자 이하)                                                                                                                                                                                                                                                                                                                        | 푸시 알림 제목              |
  | content  | `string` |              | 변수를 채운 메시지 전체가 FCM 크기 한도(4KB) 이하                                                                                                                                                                                                                                                                                                                                        | 푸시 알림 내용              |
  | linkURL  | `string` |              | 255자 이하                                                                                                                                                                                                                                                                                                                                                                               | 푸시 클릭 시 이동할 URL     |
  | imageURL | `string` |              | - 255자 이하<br/> - [App Source](/docs/guide/app-source) ver.1.6.0이상의 앱 <br/> <i style={{fontSize: "13px"}}>&nbsp;&nbsp;(25년 06월 11일 이후 빌드된 앱에서만 노출) <br/><br/> ⚠️FCM정책에 따라 아래 조건에서는 이미지가 노출되지 않을 수 있습니다.<br/> - SSL인증이 되지 않은 **http프로토콜 링크**<br/> - 용량이 **1MB**를 초과하는 이미지<br/> - **리다이렉션 처리 되는 링크**</i> | 푸시에 표시될 이미지의 링크 |

  <br/>

  \* _`linkURL`, `imageURL`은 URL 형식을 검사하지 않습니다. 변수를 채운 뒤 올바른 URL이 되는지 확인하세요._

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### VariableConfig {#v3-variable-config-definition}

내용에 쓴 변수를 채울 값입니다.

- **Property**

  | **Name**     | **Type**                                                     | **Required** | **Constraints**                                                          | **Description**                                                            |
  | ------------ | ------------------------------------------------------------ | ------------ | ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
  | valuesByUser | `{ [userId: string]: { [name: string]: string \| number } }` |              | - `INLINE_USER_IDS`에서만 사용<br/>- 키의 userId는 `userIds`에 있어야 함 | 유저별 변수 값                                                             |
  | fallbacks    | `{ [name: string]: string \| number }`                       |              | - `INLINE_MESSAGE`에서만 사용 (템플릿 발송은 템플릿의 fallback 사용)     | 유저별 값이 없을 때 쓸 기본값. 토픽 발송은 이 값으로 모든 변수를 채웁니다. |

  <br/>

  \* _변수 이름은 영문자나 `_`로 시작하고 영문자·숫자·`_`만 쓸 수 있습니다. (100자 이하)_<br/>
  \* _값은 4096자 이하의 문자열 또는 숫자입니다. `null`은 받지 않습니다._<br/>
  \* _내용에 쓰지 않은 변수의 값은 무시합니다._

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### 변수 {#v3-variables-definition}

제목(`title`)·내용(`content`)·링크(`linkURL`)·이미지 URL(`imageURL`)에 변수를 넣으면, 보낼 때 값으로 바꿉니다.

- **표기**: `${{name}}` 또는 `${{inline.name}}` (둘은 같은 변수 `name`입니다)
  - 변수 이름은 **대소문자를 구분**합니다. `${{Name}}`과 `${{name}}`은 다른 변수입니다.
  - `${{`로 시작했으면 반드시 `}}`로 닫아야 합니다. 닫지 않으면 `400 ERR-AB-NTF-02`입니다.
  - `${{`를 글자 그대로 보내는 방법은 없습니다.

- **값을 고르는 순서**

  | **발송 대상**                        | **값을 고르는 순서**                                                                                                   |
  | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
  | 개인화 (`INLINE_USER_IDS`)           | ① `valuesByUser`의 유저별 값 → ② fallback → ③ 둘 다 없으면 `400 ERR-AB-NTF-03`. 빈 문자열도 값으로 인정합니다.         |
  | 토픽 (`NACHO_TOPIC`, `CUSTOM_TOPIC`) | 모든 기기에 같은 메시지가 가므로 **fallback으로만** 채웁니다. fallback이 없는 변수가 있으면 `400 ERR-AB-NTF-03`입니다. |

  \* _fallback은 직접 넣는 메시지면 `variableConfig.fallbacks`, 템플릿 발송이면 템플릿에 등록한 `fallbacks`입니다._

- **채운 뒤 검사**: 변수를 채운 메시지마다 제목 100자(`ERR-AB-NTF-07`)와 FCM 크기 한도 4KB(`ERR-AB-NTF-06`)를 검사합니다. 개인화 발송은 유저마다 검사하고, 메시지에 해당 `userId`를 함께 알려 줍니다.

- **Example**

  ```json
  {
    "contentConfig": {
      "type": "INLINE_MESSAGE",
      "contents": {
        "title": "${{name}}님, 쿠폰이 도착했어요",
        "content": "${{coupon}} 쿠폰을 확인하세요."
      }
    },
    "variableConfig": {
      "valuesByUser": { "USER_ID_1": { "name": "나쵸", "coupon": "10%" } },
      "fallbacks": { "name": "고객", "coupon": "할인" }
    }
  }
  ```

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### SendOptions {#v3-send-options-definition}

예약·마케팅·표시 옵션입니다. 모두 선택입니다.

- **Constraint**

  | **Name**                    | **Type**  | **Default** | **사용 가능한 대상**             | **Constraints**                                                                                                                                                                                                                                                                                             | **Description**                          |
  | --------------------------- | --------- | ----------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
  | scheduleTime                | `string`  |             | 전체                             | <i style={{fontSize: "13px"}}>**형식**: `YYYY-MM-DDTHH:mm`에 초(`:ss`)와 오프셋(`+09:00`, `Z`)을 붙일 수 있음. 오프셋이 없으면 한국 시간<br/>- ex: `2026-12-24T09:00`, `2026-12-24T09:00+09:00`, `2026-12-24T00:00Z`<br/>**예약 시간 제한**: 요청을 받은 시각 기준 **최소 60초 이후**. 최대 기한은 없음</i> | 예약 시각. 없으면 즉시 발송              |
  | requestGroupId              | `string`  |             | `INLINE_USER_IDS`                | <i style={{fontSize: "13px"}}>**문자 구성**: 영문 대소문자, 숫자, 특수문자 `_.-@#$%&*+=!?~`<br/>**길이 제한**: 5~20자<br/>**제외**: 숫자로만 된 값</i>                                                                                                                                                      | 여러 요청을 하나의 발송 내역으로 묶는 값 |
  | isMarketingPush             | `boolean` | `false`     | `INLINE_USER_IDS`, `NACHO_TOPIC` | 대시보드에서 마케팅 푸시를 켠 앱만 `true` 가능                                                                                                                                                                                                                                                              | 마케팅(광고성) 푸시 여부                 |
  | isSandboxPush               | `boolean` | `false`     | 전체                             |                                                                                                                                                                                                                                                                                                             | 샌드박스 푸시 여부                       |
  | checkClicked                | `boolean` | `true`      | 전체                             |                                                                                                                                                                                                                                                                                                             | 클릭 수 집계 여부                        |
  | checkForeground             | `boolean` | `false`     | 전체                             |                                                                                                                                                                                                                                                                                                             | 앱 화면이 링크와 같을 때 알림 숨김 여부  |
  | isUsingBadge                | `boolean` | `false`     | 전체                             | [App Source](/docs/guide/app-source) ver.1.5.0 이상                                                                                                                                                                                                                                                         | 푸시 뱃지 제어 여부                      |
  | isUsingPushIcon             | `boolean` | `false`     | 전체                             |                                                                                                                                                                                                                                                                                                             | 앱에 등록한 푸시 아이콘 사용 여부        |
  | notificationCenterIconColor | `string`  |             | 전체                             | `#RRGGBB` 형식 (ex. `#ff6600`)                                                                                                                                                                                                                                                                              | Android 알림센터 아이콘 색               |

---

- **Detail Description**

  | **Name**                    | **Description**                                                                                                                                                                                                                                                                                                                                                                                                                                 |
  | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | scheduleTime                | 지정한 시각에 보냅니다. 예약을 만들 때 크레딧을 차감하고, `scheduleId`를 돌려줍니다.<br/>예약은 [예약 API](./schedules.endpoints)로 조회하고, 예약 시각 **60초 전까지** 취소할 수 있습니다.                                                                                                                                                                                                                                                     |
  | requestGroupId              | **여러 개의 분리된 푸시 요청을 하나의 발송 내역으로 묶어 관리**할 수 있도록 하는 옵션입니다.<br/><br/>&nbsp;⚠️<br/><i style={{fontSize: "13px"}}>- 연관성이 약한 요청에 같은 값을 쓰면 무관한 내역이 하나로 합쳐집니다.<br/>- **대시보드에서 예약을 취소하면 같은 `requestGroupId`를 가진 예약이 함께 취소되고, 각 예약의 크레딧을 돌려줍니다.** API의 [예약 취소](./schedules.endpoints#delete-v3-schedule)는 해당 예약 하나만 취소합니다.</i> |
  | isMarketingPush             | 광고성 정보를 담은 푸시라면 `true`로 보내세요. 동작은 [마케팅 푸시](#v3-marketing-definition)를 참고하세요.<br/>커스텀 토픽(`CUSTOM_TOPIC`)에는 값이 `false`여도 보낼 수 없습니다.                                                                                                                                                                                                                                                              |
  | isSandboxPush               | 테스트 발송으로 표시합니다. 동작은 [샌드박스 푸시](#v3-sandbox-definition)를 참고하세요.                                                                                                                                                                                                                                                                                                                                                        |
  | checkClicked                | `false`로 보내면 이 발송을 클릭 수 집계에서 뺍니다.                                                                                                                                                                                                                                                                                                                                                                                             |
  | checkForeground             | `true`로 보내면, 앱이 열려 있고 보고 있는 화면이 `linkURL`과 같을 때 알림을 띄우지 않습니다. (ex. 채팅방을 보고 있는 유저에게 같은 채팅방 알림을 띄우지 않을 때)                                                                                                                                                                                                                                                                                |
  | isUsingBadge                | [**Android**] OS가 뱃지를 자동으로 처리하므로 설정값과 관계없이 Android 정책에 따라 뱃지가 나타납니다.<br/>[**iOS**] 알림이 도착하면 앱 아이콘에 뱃지 '**1**'을 표시합니다.                                                                                                                                                                                                                                                                     |
  | isUsingPushIcon             | `true`로 보내면 앱에 등록한 푸시 아이콘을 씁니다.<br/>&nbsp;⚠️<br/><i style={{fontSize: "13px"}}>- 푸시 아이콘을 넣지 않고 빌드한 앱은 Android에서 기본 확성기 아이콘이 표시됩니다.</i>                                                                                                                                                                                                                                                         |
  | notificationCenterIconColor | Android 알림센터에 표시되는 아이콘의 색입니다. `isUsingPushIcon`이 `true`일 때만 적용됩니다.                                                                                                                                                                                                                                                                                                                                                    |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### 마케팅 푸시 {#v3-marketing-definition}

`isMarketingPush: true`로 보낸 푸시의 동작입니다. 광고성 푸시의 법적 의무와 동의 관리는 [마케팅 푸시 가이드](/docs/guide/push/marketing-push)를 참고하세요.

- **공통**: nachocode 대시보드에서 앱의 마케팅 푸시를 켜야 합니다. 꺼져 있으면 `400 ERR-AB-NTF-08`입니다.
- **야간 시간대**: 한국 시간 **21:00~08:00**에는 야간 수신 동의까지 확인합니다. 즉시 발송은 요청을 받은 시각이 아니라, 예약은 예약을 만든 시각이 아니라 **실제로 보내는 시각**을 기준으로 판단합니다. 예를 들어 20:59:59에 받은 즉시 발송이 21:00에 나가면 야간 수신에도 동의한 대상에게 보냅니다.

| **발송 대상**                | **동작**                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 나쵸토픽 (`NACHO_TOPIC`)     | `target`의 기기 중 마케팅 수신에 동의한 기기로 보냅니다. 야간 시간대에는 야간 수신에도 동의한 기기로 보냅니다.                                                                                                                                                                                                                                                                                                                                                         |
| 개인화 (`INLINE_USER_IDS`)   | - **[앱 유저 API](../../app-user/user-preferences.endpoints)를 활성화한 앱**: nachocode에 저장된 동의를 기준으로, 마케팅 수신에 동의한 유저에게만 보냅니다. 야간 시간대에는 야간 수신에도 동의한 유저에게만 보냅니다. 걸러진 유저는 발송 결과에서 토큰 없음(`tokenNotFoundUsers`)으로 집계되며, 크레딧은 차감됩니다.<br/>- **그 밖의 앱**: nachocode에 동의 정보가 없으므로 `userIds`의 모든 유저에게 보냅니다. **수신 동의 여부는 고객사가 확인한 뒤 보내야 합니다.** |
| 커스텀 토픽 (`CUSTOM_TOPIC`) | 마케팅 푸시 옵션을 쓸 수 없습니다. (`400 ERR-AB-NTF-01`)                                                                                                                                                                                                                                                                                                                                                                                                               |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### 샌드박스 푸시 {#v3-sandbox-definition}

`isSandboxPush: true`로 보낸 푸시의 동작입니다. 샌드박스 앱은 [샌드박스 앱 가이드](/docs/guide/sandbox/sandbox-overview)를 참고하세요.

| **발송 대상**                | **동작**                                                                                                                         |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 나쵸토픽 (`NACHO_TOPIC`)     | 샌드박스 앱 빌드를 설치한 기기에만 보냅니다.                                                                                     |
| 개인화 (`INLINE_USER_IDS`)   | 받는 대상은 바뀌지 않고, 발송 내역에 샌드박스 발송으로 표시합니다.                                                               |
| 커스텀 토픽 (`CUSTOM_TOPIC`) | 지금은 받는 대상이 바뀌지 않고 발송 내역에만 표시합니다. **앞으로 샌드박스 앱 빌드를 설치한 기기에만 보내도록 바뀔 예정입니다.** |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### Notification {#v3-notification-result-definition}

발송 결과 조회 응답입니다. 시각은 모두 `YYYY-MM-DDTHH:mm:ss+09:00` 형식입니다.

- **Property**

  | **Properties**  | **Type**           | **Description**                                                       |
  | --------------- | ------------------ | --------------------------------------------------------------------- |
  | notificationId  | `string`           | 발송 ID                                                               |
  | scheduleId      | `string` \| `null` | 예약에서 나온 발송이면 그 예약 ID, 아니면 `null`                      |
  | audienceType    | `string`           | 발송 대상 유형 (`INLINE_USER_IDS` \| `NACHO_TOPIC` \| `CUSTOM_TOPIC`) |
  | target          | `string`           | (`NACHO_TOPIC`만) 나쵸토픽 대상                                       |
  | topicName       | `string`           | (`CUSTOM_TOPIC`만) 커스텀 토픽 이름. 토픽을 삭제했으면 빠집니다.      |
  | status          | `string`           | 처리 상태 ([상태 값](#v3-notification-status-definition))             |
  | requestedAt     | `string`           | 요청 시각                                                             |
  | sentAt          | `string` \| `null` | 발송 시각. 보내기 전이면 `null`                                       |
  | isSandboxPush   | `boolean`          | 샌드박스 발송 여부                                                    |
  | isMarketingPush | `boolean`          | 마케팅 푸시 여부                                                      |
  | counts          | `object`           | 집계 (아래 참고)                                                      |

- **counts**

  | **Properties**     | **Type** | **발송 대상** | **Description**                                                                                                                             |
  | ------------------ | -------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
  | requestedUsers     | `number` | 개인화        | 요청한 유저 수 (중복 제외)                                                                                                                  |
  | tokenNotFoundUsers | `number` | 개인화        | 토큰이 없는 유저 수 (마케팅 동의로 걸러진 유저 포함). 처리가 끝나기 전에는 `0`입니다.                                                       |
  | sentUsers          | `number` | 개인화        | 발송에 성공한 유저 수. 유저의 기기(토큰) 중 하나라도 FCM이 발송을 받았으면 성공으로 셉니다.                                                 |
  | failedUsers        | `number` | 개인화        | 토큰은 있지만 모든 기기로의 발송이 실패한 유저 수. `sentUsers`와 겹치지 않습니다.                                                           |
  | subscribedTokens   | `number` | 토픽          | 실제로 보낸 대상의 발송 당시 구독 토큰 수. 나쵸토픽 마케팅 푸시는 보낸 시각의 [야간 여부](#v3-marketing-definition)에 맞는 대상 기준입니다. |

- **Example** (나쵸토픽)

  ```json
  {
    "notificationId": "ntf_01JFA8QZ3K7W5V2H9G4M1N8B6C",
    "scheduleId": "sch_01JFA8R0D2M2X9TB4N6CZP1R5S",
    "audienceType": "NACHO_TOPIC",
    "target": "USERS",
    "status": "completed",
    "requestedAt": "2026-12-24T10:00:00+09:00",
    "sentAt": "2026-12-24T10:00:01+09:00",
    "isSandboxPush": false,
    "isMarketingPush": true,
    "counts": { "subscribedTokens": 15230 }
  }
  ```

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### 발송 상태 값 {#v3-notification-status-definition}

| **status**   | **Description**                                                                                                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `queued`     | 접수했고 아직 보내기 전입니다. (개인화)                                                                                                                                          |
| `processing` | 보내는 중입니다.                                                                                                                                                                 |
| `completed`  | 처리를 마쳤습니다. 유저별 성공·실패는 `counts`로 확인합니다. 일부 유저가 실패해도 `completed`입니다. 만료·삭제된 토큰처럼 기기 쪽 사유로 모든 유저가 실패해도 `completed`입니다. |
| `failed`     | 요청 전체가 발송되지 못했습니다. 환급 기준은 [크레딧 차감과 환급](./intro#v3-credits-refund)을 참고하세요.                                                                       |
