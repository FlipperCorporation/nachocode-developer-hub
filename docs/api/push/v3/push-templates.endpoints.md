---
sidebar_label: 템플릿 관리
pagination_label: 푸시 알림 V3 템플릿 관리
description: nachocode 푸시 알림 V3 API의 템플릿 생성, 조회, 수정, 삭제 엔드포인트의 요청과 응답 구조, 변수 fallback 규칙, 에러 케이스를 안내합니다.
keywords:
  [
    푸시 알림 V3,
    푸시 템플릿,
    메시지 템플릿,
    템플릿 API,
    푸시 변수,
    fallback,
    나쵸코드 푸시,
    nachocode 푸시,
    푸시 API,
  ]
image: /img/docs/thumbnails/API/push.png
---

# 푸시 알림 V3 템플릿 API Endpoints

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/API/push.png'/>

> 🔔 **최신화 일자:** 2026-12-18

<!-- 2026-12-18 최초 생성 / 푸시 알림 V3 템플릿 API -->

<br/>

자주 보내는 메시지를 템플릿으로 저장해 두고, [발송 API](./notifications.endpoints#post-v3-notifications)에서 `contentConfig.type: "TEMPLATE_ID"`와 `templateId`로 보냅니다.
템플릿에는 [변수](./notifications.endpoints#v3-variables-definition)와 그 기본값(fallback)을 함께 저장할 수 있습니다.

이 문서에서는 **API 사용법**, **요청/응답 형식**, **에러 케이스** 등을 다룹니다.
인증, 요청 한도, 멱등 키 같은 공통 규칙은 [V3 개요](./intro)를 먼저 확인하세요.

:::info 템플릿과 예약

예약은 예약을 만들 때 템플릿 내용을 복사해 둡니다. 템플릿을 수정하거나 삭제해도 **이미 만든 예약은 예약할 때의 내용으로 발송**됩니다.

:::

## **[POST] `/api/push/v3/templates`** {#post-v3-templates}

### 설명 {#post-v3-templates-summary}

- 템플릿을 만들고 `templateId`를 돌려줍니다.
- 제목·내용·링크·이미지 URL에 변수를 쓸 수 있고, `fallbacks`에 변수의 기본값을 저장할 수 있습니다.
- 템플릿은 크레딧을 차감하지 않습니다. 템플릿으로 발송할 때 차감합니다.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#post-v3-templates-request}

- **Header**

  | **Parameter**   | **Type** | **Required** | **Description**                                           |
  | --------------- | -------- | ------------ | --------------------------------------------------------- |
  | x-api-key       | `string` | ✔            | API 키                                                    |
  | x-secret-key    | `string` | ✔            | Secret 키                                                 |
  | Idempotency-Key | `string` |              | 중복 생성 방지용 멱등 키 ([상세](./intro#v3-idempotency)) |

- **Body**

  | **Parameter** | **Type**                               | **Required** | **Constraints**                                                             | **Description**                                  |
  | ------------- | -------------------------------------- | ------------ | --------------------------------------------------------------------------- | ------------------------------------------------ |
  | name          | `string`                               | ✔            | 빈 문자열 불가, 200자 이하. 같은 이름을 여러 템플릿에 써도 됩니다.          | 템플릿 이름 (관리용)                             |
  | description   | `string`                               |              | 300자 이하                                                                  | 템플릿 설명 (관리용)                             |
  | title         | `string`                               | ✔            | 빈 문자열 불가, 100자 이하                                                  | 푸시 알림 제목                                   |
  | content       | `string`                               |              |                                                                             | 푸시 알림 내용                                   |
  | linkURL       | `string`                               |              | 255자 이하                                                                  | 푸시 클릭 시 이동할 URL                          |
  | imageURL      | `string`                               |              | 255자 이하. 이미지 파일이 아닌 URL을 받습니다.                              | 푸시에 표시될 이미지의 링크                      |
  | fallbacks     | `{ [name: string]: string \| number }` |              | - 템플릿에 쓴 변수만 넣을 수 있음<br/>- 값은 4096자 이하의 문자열 또는 숫자 | 변수의 기본값                                    |
  | isActive      | `boolean`                              |              | 기본 `true`                                                                 | 활성 여부. 비활성 템플릿으로는 보낼 수 없습니다. |

  <br/>

  \* _제목 100자, 메시지 크기 4KB는 템플릿을 만들 때가 아니라 **발송할 때** 변수를 채운 뒤 검사합니다._<br/>
  \* _토픽 발송에 쓸 템플릿은 모든 변수에 fallback이 있어야 합니다. 토픽 발송은 fallback으로만 변수를 채웁니다._

- **Example**

  ```bash
  curl -X POST "https://app.nachocode.io/api/push/v3/templates" \
    -H "Content-Type: application/json" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE" \
    -H "Idempotency-Key: 0b7e9f2c-3a4d-4e5f-8a9b-1c2d3e4f5a6b" \
    -d '{
      "name": "배송 시작 알림",
      "description": "주문 상품 출고 시 발송",
      "title": "${{name}}님, 주문하신 상품이 출발했어요",
      "content": "주문번호 ${{orderNo}} 배송을 시작했습니다.",
      "linkURL": "https://SERVICE_DOMAIN/orders/${{orderNo}}",
      "fallbacks": { "name": "고객" }
    }'
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#post-v3-templates-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type** | **Description**                |
    | -------------- | -------- | ------------------------------ |
    | status         | `number` | HTTP 응답 상태 코드 (201)      |
    | templateId     | `string` | 만든 템플릿 ID (`tpl_`로 시작) |

  - **Example**

    ```json
    { "templateId": "tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN" }
    ```

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**                                                           | **Description**                                                     |
    | ------------- | --------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------- |
    | ERR-AB-TPL-02 | 400             | `<field>: <원인>`                                                     | 변수 표기 오류 (ex. 닫히지 않은 `${{`). `field`는 `title` 등입니다. |
    | ERR-AB-TPL-03 | 400             | `fallbacks has a variable that is not used in the template. (<name>)` | 템플릿에 쓰지 않은 변수가 `fallbacks`에 있음                        |

  \* _이 엔드포인트는 멱등 키(`ERR-AB-IDM-*`)를 본문 검증보다 먼저 확인합니다._

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **[GET] `/api/push/v3/templates`** {#get-v3-templates}

### 설명 {#get-v3-templates-summary}

- V3 API로 만든 템플릿 목록을 **최근에 만든 순서**로 돌려줍니다.
- 비활성 템플릿도 포함하고, 삭제한 템플릿은 빠집니다.
- 한 번에 최대 100개씩 가져오고, 다음 페이지는 응답의 `nextCursor`로 가져옵니다.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#get-v3-templates-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Query Parameter**

  | **Parameter** | **Type** | **Required** | **Constraints**                  | **Description**                             |
  | ------------- | -------- | ------------ | -------------------------------- | ------------------------------------------- |
  | limit         | `number` |              | 1~100 사이의 정수 (기본 20)      | 한 페이지에 가져올 개수                     |
  | cursor        | `string` |              | 앞 페이지 응답의 `nextCursor` 값 | 다음 페이지를 가져올 위치. 없으면 첫 페이지 |

- **Example**

  ```bash
  curl -X GET "https://app.nachocode.io/api/push/v3/templates?limit=20" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE"
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#get-v3-templates-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type**                                | **Description**                                          |
    | -------------- | --------------------------------------- | -------------------------------------------------------- |
    | data           | [`Template[]`](#v3-template-definition) | 템플릿 목록                                              |
    | nextCursor     | `string` \| `null`                      | 다음 페이지를 가져올 `cursor` 값. 마지막 페이지면 `null` |

  - **Example**

    ```json
    {
      "data": [
        {
          "templateId": "tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN",
          "name": "배송 시작 알림",
          "description": "주문 상품 출고 시 발송",
          "title": "${{name}}님, 주문하신 상품이 출발했어요",
          "content": "주문번호 ${{orderNo}} 배송을 시작했습니다.",
          "linkURL": "https://SERVICE_DOMAIN/orders/${{orderNo}}",
          "imageURL": null,
          "variables": ["name", "orderNo"],
          "fallbacks": { "name": "고객" },
          "isActive": true,
          "createdAt": "2026-12-18T14:00:00+09:00",
          "updatedAt": "2026-12-18T14:00:00+09:00"
        }
      ],
      "nextCursor": null
    }
    ```

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **[GET] `/api/push/v3/templates/{templateId}`** {#get-v3-template}

### 설명 {#get-v3-template-summary}

- 템플릿 하나를 조회합니다. 비활성 템플릿도 조회할 수 있습니다.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#get-v3-template-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Path Parameter**

  | **Parameter** | **Type** | **Required** | **Description**           |
  | ------------- | -------- | ------------ | ------------------------- |
  | templateId    | `string` | ✔            | 템플릿 ID (`tpl_`로 시작) |

- **Example**

  ```bash
  curl -X GET "https://app.nachocode.io/api/push/v3/templates/tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE"
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#get-v3-template-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type**                              | **Description**           |
    | -------------- | ------------------------------------- | ------------------------- |
    | status         | `number`                              | HTTP 응답 상태 코드 (200) |
    | response       | [`Template`](#v3-template-definition) | 템플릿                    |

  - **Example**: [Template](#v3-template-definition) 참고

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**           | **Description**                                             |
    | ------------- | --------------- | --------------------- | ----------------------------------------------------------- |
    | ERR-AB-TPL-01 | 404             | `Template not found.` | 없거나 삭제된 템플릿, 다른 앱의 템플릿, 또는 형식이 틀린 ID |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **[PATCH] `/api/push/v3/templates/{templateId}`** {#patch-v3-template}

### 설명 {#patch-v3-template-summary}

- 보낸 필드만 바꾸고, 수정한 뒤의 템플릿 전체를 돌려줍니다.
- 이미 만든 예약은 바뀌지 않습니다. (예약할 때 내용을 복사해 둡니다)

| **보낸 값**                                            | **동작**                                                                                                                                |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `description`, `content`, `linkURL`, `imageURL`에 `""` | 해당 값을 지웁니다.                                                                                                                     |
| `name`, `title`에 `""`                                 | `400 ERR-AB-V3C-01`. 비울 수 없습니다.                                                                                                  |
| `fallbacks`                                            | fallback **전체를 보낸 값으로 바꿉니다.** `{}`를 보내면 모두 지웁니다. 수정한 내용에 쓰지 않은 변수가 있으면 `400 ERR-AB-TPL-03`입니다. |
| `fallbacks`를 빼고 내용만 수정                         | 기존 fallback을 유지하되, 수정한 내용에서 더 이상 쓰지 않는 변수의 fallback은 지웁니다.                                                 |
| 어느 필드든 `null`                                     | `400 ERR-AB-V3C-01`. 값을 지우려면 `""`를, 바꾸지 않으려면 필드를 빼고 보내세요.                                                        |

\* _`variables`는 수정한 내용을 기준으로 다시 만듭니다._

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#patch-v3-template-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Path Parameter**

  | **Parameter** | **Type** | **Required** | **Description**           |
  | ------------- | -------- | ------------ | ------------------------- |
  | templateId    | `string` | ✔            | 템플릿 ID (`tpl_`로 시작) |

- **Body**

  [템플릿 생성](#post-v3-templates-request)과 같은 필드를 받으며, 모두 선택입니다. 길이 제한도 같습니다.

- **Example**

  ```bash
  curl -X PATCH "https://app.nachocode.io/api/push/v3/templates/tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN" \
    -H "Content-Type: application/json" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE" \
    -d '{
      "title": "${{name}}님, 상품이 곧 도착해요",
      "isActive": false
    }'
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#patch-v3-template-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type**                              | **Description**           |
    | -------------- | ------------------------------------- | ------------------------- |
    | status         | `number`                              | HTTP 응답 상태 코드 (200) |
    | response       | [`Template`](#v3-template-definition) | 수정한 뒤의 템플릿        |

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**                                                           | **Description**                                             |
    | ------------- | --------------- | --------------------------------------------------------------------- | ----------------------------------------------------------- |
    | ERR-AB-TPL-01 | 404             | `Template not found.`                                                 | 없거나 삭제된 템플릿, 다른 앱의 템플릿, 또는 형식이 틀린 ID |
    | ERR-AB-TPL-02 | 400             | `<field>: <원인>`                                                     | 변수 표기 오류                                              |
    | ERR-AB-TPL-03 | 400             | `fallbacks has a variable that is not used in the template. (<name>)` | 수정한 내용에 쓰지 않은 변수가 `fallbacks`에 있음           |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **[DELETE] `/api/push/v3/templates/{templateId}`** {#delete-v3-template}

### 설명 {#delete-v3-template-summary}

- 템플릿을 삭제합니다. 삭제한 템플릿은 조회·수정·발송에 쓸 수 없습니다.
  - 삭제한 템플릿으로 발송하면 `404 ERR-AB-NTF-10`입니다.
- 이미 만든 예약은 예약할 때 복사해 둔 내용으로 그대로 발송됩니다. 예약도 멈추려면 [예약 취소](./schedules.endpoints#delete-v3-schedule)를 호출하세요.
- 이미 삭제한 템플릿을 다시 삭제하면 `404 ERR-AB-TPL-01`입니다.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#delete-v3-template-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔            | API 키          |
  | x-secret-key  | `string` | ✔            | Secret 키       |

- **Path Parameter**

  | **Parameter** | **Type** | **Required** | **Description**           |
  | ------------- | -------- | ------------ | ------------------------- |
  | templateId    | `string` | ✔            | 템플릿 ID (`tpl_`로 시작) |

- **Example**

  ```bash
  curl -X DELETE "https://app.nachocode.io/api/push/v3/templates/tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE"
  ```

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Response {#delete-v3-template-response}

- **Success Response**

  - **Property**

    | **Properties** | **Type** | **Description**  |
    | -------------- | -------- | ---------------- |
    | templateId     | `string` | 삭제한 템플릿 ID |
    | status         | `string` | 항상 `deleted`   |

  - **Example**

    ```json
    { "templateId": "tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN", "status": "deleted" }
    ```

---

- **Error Response**

  - [Error Response](./intro#v3-error-response)

  - 에러코드

    <i style={{fontSize: "14px"}}>이 외 에러코드는 [V3 공통 에러코드](./intro#v3-common-error-code)에서 확인 가능합니다.</i>

    | **ErrorCode** | **Status Code** | **Message**           | **Description**                                                  |
    | ------------- | --------------- | --------------------- | ---------------------------------------------------------------- |
    | ERR-AB-TPL-01 | 404             | `Template not found.` | 없거나 이미 삭제된 템플릿, 다른 앱의 템플릿, 또는 형식이 틀린 ID |

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **상수 및 객체 상세 설명**

### Template {#v3-template-definition}

템플릿 정보입니다. 시각은 모두 `YYYY-MM-DDTHH:mm:ss+09:00` 형식입니다.

- **Property**

  | **Properties** | **Type**                               | **Description**                                     |
  | -------------- | -------------------------------------- | --------------------------------------------------- |
  | templateId     | `string`                               | 템플릿 ID                                           |
  | name           | `string`                               | 템플릿 이름                                         |
  | description    | `string` \| `null`                     | 템플릿 설명                                         |
  | title          | `string`                               | 푸시 알림 제목                                      |
  | content        | `string`                               | 푸시 알림 내용. 없으면 `""`                         |
  | linkURL        | `string` \| `null`                     | 푸시 클릭 시 이동할 URL                             |
  | imageURL       | `string` \| `null`                     | 푸시에 표시될 이미지의 링크                         |
  | variables      | `string[]`                             | 템플릿에 쓴 변수 이름. 처음 나온 순서대로 담습니다. |
  | fallbacks      | `{ [name: string]: string \| number }` | 변수의 기본값                                       |
  | isActive       | `boolean`                              | 활성 여부. `false`면 발송에 쓸 수 없습니다.         |
  | createdAt      | `string`                               | 만든 시각                                           |
  | updatedAt      | `string`                               | 마지막으로 수정한 시각                              |

- **Example**

  ```json
  {
    "templateId": "tpl_01JF9ZK2W3E4R5T6Y7X8C9V0BN",
    "name": "배송 시작 알림",
    "description": "주문 상품 출고 시 발송",
    "title": "${{name}}님, 주문하신 상품이 출발했어요",
    "content": "주문번호 ${{orderNo}} 배송을 시작했습니다.",
    "linkURL": "https://SERVICE_DOMAIN/orders/${{orderNo}}",
    "imageURL": null,
    "variables": ["name", "orderNo"],
    "fallbacks": { "name": "고객" },
    "isActive": true,
    "createdAt": "2026-12-18T14:00:00+09:00",
    "updatedAt": "2026-12-18T14:00:00+09:00"
  }
  ```

  \* _이 템플릿은 `orderNo`에 fallback이 없으므로 개인화 발송에서 `valuesByUser`로 `orderNo`를 채워야 합니다. 토픽 발송에는 쓸 수 없습니다._
