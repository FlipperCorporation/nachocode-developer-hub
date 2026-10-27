---
sidebar_label: 통합 푸시 전송
pagination_label: 통합 푸시 전송
description: nachocode 통합 푸시 API의 요청 구조 및 사용 방법을 안내합니다.
keywords:
  [
    통합 푸시,
    개인화 푸시,
    전체 푸시,
    토픽 푸시,
    템플릿 푸시,
    사용자 맞춤 메시지,
    푸시 알림,
    나쵸코드 푸시,
    nachocode 푸시,
    푸시 API,
  ]
image: /img/docs/thumbnails/API/push.png
---

# 통합 푸시 알림 API Endpoints

import { ThumbnailImage } from '@site/src/components/common/image/thumbnail-image';

<ThumbnailImage src='/img/docs/thumbnails/API/push.png'/>

> 🔔 **최신화 일자:** 2026-10-27

<!-- 2026-10-27 최초 생성 -->

<br/>

nachocode 통합 푸시 API는 하나의 엔드포인트에서 개인화 푸시, 전체 푸시, 토픽 푸시 전송을 지원합니다.

이 문서에서는 **API 사용법**, **요청 형식**, **메시지 및 전송 대상 설정** 등을 다룹니다.

## **[POST] `/api/push/v2/integrated`** {#post-v2-integrated}

### 설명 {#post-v2-integrated-summary}

- 메시지를 직접 작성하거나 등록된 템플릿을 사용하여 푸시를 전송합니다.
- 유저 ID 목록, 커스텀 토픽 또는 나쵸 토픽으로 전송 대상을 지정합니다.
- 유저 ID 목록으로 전송할 때 변수를 사용하여 유저별 메시지를 구성할 수 있습니다.

<hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/>

### Request {#post-v2-integrated-request}

- **Header**

  | **Parameter** | **Type** | **Required** | **Description** |
  | ------------- | -------- | ------------ | --------------- |
  | x-api-key     | `string` | ✔           | API 키          |
  | x-secret-key  | `string` | ✔           | Secret 키       |

- **Body**

  | **Parameter**  | **Type**                                                        | **Required** | **Constraints**                          | **Description**              |
  | -------------- | --------------------------------------------------------------- | ------------ | ---------------------------------------- | ---------------------------- |
  | contentConfig  | [`ContentConfig`](#integrated-push-content-config-definition)   | ✔           |                                          | 전송할 메시지 설정           |
  | audienceConfig | [`AudienceConfig`](#integrated-push-audience-config-definition) | ✔           |                                          | 전송 대상 설정               |
  | variableConfig | [`VariableConfig`](#integrated-push-variable-config-definition) |              | `INLINE_USER_IDS` 전송에서 사용          | 유저별 변수 값과 대체값 설정 |
  | options        | `object`                                                        |              | 전송 유형에 따라 사용 가능한 옵션이 다름 | 푸시 상세 옵션               |

  <br/>

- **Example**

  ```bash
  curl -X POST "https://app.nachocode.io/api/push/v2/integrated" \
    -H "Content-Type: application/json" \
    -H "x-api-key: API_KEY_VALUE" \
    -H "x-secret-key: SECRET_KEY_VALUE" \
    -d '{
      "contentConfig": {
        "type": "INLINE_MESSAGE",
        "contents": {
          "title": "나쵸코드 업데이트",
          "content": "새로운 기능이 추가되었습니다.",
          "linkURL": "https://SERVICE_DOMAIN",
          "imageURL": "https://IMAGE_DOMAIN/path/sample-image.jpg"
        }
      },
      "audienceConfig": {
        "type": "INLINE_USER_IDS",
        "userIds": ["USER_ID_1", "USER_ID_2"]
      }
    }'
  ```

<br/><br/><hr style={{ border: "1px solid #8E8C8C"}} /><br/>

## **상수 및 객체 상세 설명**

### ContentConfig {#integrated-push-content-config-definition}

전송할 메시지를 설정합니다. `type`에 따라 메시지를 직접 입력하거나 등록된 템플릿을 지정합니다.

- **Constraint**

  | **Name**   | **Type**                                           | **Required** | **Constraints**                 | **Description**                     |
  | ---------- | -------------------------------------------------- | ------------ | ------------------------------- | ----------------------------------- |
  | type       | `string`                                           | ✔           | `INLINE_MESSAGE`, `TEMPLATE_ID` | 메시지 구성 방식                    |
  | contents   | [`Contents`](#integrated-push-contents-definition) | 조건부       | `INLINE_MESSAGE`일 때 필수      | 직접 작성한 메시지                  |
  | templateId | `string`                                           | 조건부       | `TEMPLATE_ID`일 때 필수         | 템플릿 생성 시 부여된 문자열 고유값 |

---

- **Detail Description**

  | **Name**       | **Description**                                                       |
  | -------------- | --------------------------------------------------------------------- |
  | INLINE_MESSAGE | `contents`에 입력한 제목, 본문, 링크 및 이미지로 메시지를 구성합니다. |
  | TEMPLATE_ID    | `templateId`로 지정한 템플릿의 메시지를 사용합니다.                   |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### Contents {#integrated-push-contents-definition}

`contentConfig.type`이 `INLINE_MESSAGE`일 때 사용하는 메시지 객체입니다.

- **Property**

  | **Parameter** | **Type** | **Description**             |
  | ------------- | -------- | --------------------------- |
  | title         | `string` | 푸시 알림 제목              |
  | content       | `string` | 푸시 알림 내용              |
  | linkURL       | `string` | 푸시 클릭 시 이동할 URL     |
  | imageURL      | `string` | 푸시에 표시될 이미지의 링크 |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### AudienceConfig {#integrated-push-audience-config-definition}

푸시를 전송할 대상을 설정합니다. `type`에 맞는 대상 정보를 함께 전달합니다.

- **Constraint**

  | **Name**      | **Type**   | **Required** | **Constraints**                                     | **Description**                             |
  | ------------- | ---------- | ------------ | --------------------------------------------------- | ------------------------------------------- |
  | type          | `string`   | ✔           | `INLINE_USER_IDS`, `CUSTOM_TOPIC_ID`, `NACHO_TOPIC` | 전송 대상 지정 방식                         |
  | userIds       | `string[]` | 조건부       | `INLINE_USER_IDS`일 때 필수                         | 푸시를 전송할 유저 ID 목록                  |
  | customTopicId | `string`   | 조건부       | `CUSTOM_TOPIC_ID`일 때 필수                         | 사용자가 생성한 커스텀 토픽의 문자열 고유값 |
  | topic         | `string`   | 조건부       | `NACHO_TOPIC`일 때 필수. 사용 가능 값: `ALL`        | 나쵸코드에서 관리하는 토픽                  |

---

- **Example**

  ```json
  {
    "type": "INLINE_USER_IDS",
    "userIds": ["USER_ID_1", "USER_ID_2"]
  }
  ```

  ```json
  {
    "type": "CUSTOM_TOPIC_ID",
    "customTopicId": "CUSTOM_TOPIC_ID"
  }
  ```

  ```json
  {
    "type": "NACHO_TOPIC",
    "topic": "ALL"
  }
  ```

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### VariableConfig {#integrated-push-variable-config-definition}

제목, 본문, 링크, 이미지에 포함된 `${{변수명}}` 형식의 자리표시자에 유저별 값을 대입합니다.

:::warning

`variableConfig`는 `audienceConfig.type`이 `INLINE_USER_IDS`인 경우에 사용할 수 있습니다.

:::

`variableKeys`와 `fallbacks`는 하위에 `inline` 프로퍼티를 갖는 객체입니다. 현재는 `inline`만 지원하며, `user`는 지원하지 않습니다.

- **Property**

  | **Parameter**       | **Type**                           | **Description**                                                                                   |
  | ------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------- |
  | variableKeys        | `object`                           | 변수 이름 설정. `inline`에 변수 이름 배열을 전달합니다.                                           |
  | variableKeys.inline | `string[]`                         | 사용할 변수 이름 목록. 배열 순서가 유저별 값의 열 순서를 결정합니다.                              |
  | valuesToUsers       | `(string \| number \| null)[][]`   | 유저별 변수 값. 행 순서는 `audienceConfig.userIds`, 열 순서는 `variableKeys.inline`과 대응합니다. |
  | fallbacks           | `object`                           | 변수별 대체값 설정. `inline`에 변수 이름과 대체값을 전달합니다.                                   |
  | fallbacks.inline    | `Record<string, string \| number>` | 변수 값이 없을 때 사용할 변수별 대체값                                                            |
  | fallbackMode        | `string`                           | 대체값 적용 방식. 사용 가능 값: `MISSING_ONLY`                                                    |

---

- **Detail Description**

  | **Name**      | **Description**                                                                                                                                 |
  | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
  | variableKeys  | `variableKeys.inline`에 메시지에 사용한 변수 이름을 선언합니다. 각 유저의 변수 값은 이 배열과 같은 순서로 전달합니다.                           |
  | valuesToUsers | 바깥 배열의 길이는 전송 대상 유저 수와 같아야 하며, 각 행의 길이는 변수 수와 같아야 합니다. JSON 요청에서 값이 없는 항목은 `null`로 전달합니다. |
  | fallbacks     | `MISSING_ONLY` 모드에서는 유저별 값이 `null`인 항목에 `fallbacks.inline`에 설정한 해당 변수의 대체값을 사용합니다.                              |
  | fallbackMode  | `MISSING_ONLY`는 값이 없는 항목에만 대체값을 적용하며, 전달된 값은 그대로 사용합니다.                                                           |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### 변수 사용 예시 {#integrated-push-variable-example}

- **Example**

  ```json
  {
    "contentConfig": {
      "type": "INLINE_MESSAGE",
      "contents": {
        "title": "${{eventName}} 행사 중 ${{percentage}}% 할인!",
        "content": "${{productName}} 상품을 확인해 보세요.",
        "linkURL": "https://SERVICE_DOMAIN/${{userId}}"
      }
    },
    "audienceConfig": {
      "type": "INLINE_USER_IDS",
      "userIds": ["uid1", "uid2", "uid3"]
    },
    "variableConfig": {
      "variableKeys": {
        "inline": ["eventName", "percentage", "productName", "userId"]
      },
      "valuesToUsers": [
        ["추석맞이", 50, "선물세트", "uid1"],
        ["블랙프라이데이", 90, null, "uid2"],
        [null, null, null, null]
      ],
      "fallbacks": {
        "inline": {
          "eventName": "특가",
          "percentage": 20,
          "productName": "전체",
          "userId": "main"
        }
      },
      "fallbackMode": "MISSING_ONLY"
    }
  }
  ```

- **실제 전송 예시**

  | **User ID** | **제목**                         | **내용**                       | **이동 URL**                |
  | ----------- | -------------------------------- | ------------------------------ | --------------------------- |
  | uid1        | 추석맞이 행사 중 50% 할인!       | 선물세트 상품을 확인해 보세요. | https://SERVICE_DOMAIN/uid1 |
  | uid2        | 블랙프라이데이 행사 중 90% 할인! | 전체 상품을 확인해 보세요.     | https://SERVICE_DOMAIN/uid2 |
  | uid3        | 특가 행사 중 20% 할인!           | 전체 상품을 확인해 보세요.     | https://SERVICE_DOMAIN/main |

<br/><hr style={{border: "1px dashed #8E8C8C", opacity: "0.2"}}/><br/>

### 템플릿 사용 예시 {#integrated-push-template-example}

`contentConfig.type`을 `TEMPLATE_ID`로 지정하고 템플릿의 문자열 고유값을 전달합니다.
템플릿에 변수가 설정되어 있으면 템플릿의 `variableKeys.inline` 순서에 맞춰 유저별 값을 전달합니다.

- **Example**

  다음 예시는 템플릿의 `variableKeys.inline` 순서가 `eventName`, `percentage`, `productName`, `userId`인 경우입니다.

  ```json
  {
    "contentConfig": {
      "type": "TEMPLATE_ID",
      "templateId": "stgq2nek1"
    },
    "audienceConfig": {
      "type": "INLINE_USER_IDS",
      "userIds": ["uid1", "uid2"]
    },
    "variableConfig": {
      "valuesToUsers": [
        ["추석맞이", 50, "선물세트", "uid1"],
        ["블랙프라이데이", 90, null, "uid2"]
      ]
    }
  }
  ```

---

- **Detail Description**

  | **Name**         | **Description**                                                                                                                                                                                           |
  | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | 템플릿 설정 사용 | 요청에서 대체값 설정을 전달하지 않으면 템플릿에 저장된 `fallbacks`, `fallbackMode`를 사용합니다.                                                                                                          |
  | 대체값 변경      | `variableConfig.fallbacks.inline`에 변경할 변수의 대체값을 전달합니다. 예를 들어 `"fallbacks": {"inline": {"percentage": 20, "productName": "전체"}}`를 전달하면 해당 변수의 대체값을 변경할 수 있습니다. |
  | 적용 방식 변경   | `variableConfig.fallbackMode`를 전달하면 템플릿에 저장된 적용 방식 대신 요청값을 사용합니다.                                                                                                              |
