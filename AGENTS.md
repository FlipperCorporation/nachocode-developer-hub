# AGENTS.md

AI 코딩 에이전트(Claude Code, Codex, Cursor 등)가 이 저장소에서 작업할 때 따르는 안내서입니다. `CLAUDE.md`는 이 파일을 가져오는 링크일 뿐이므로 내용은 여기에만 씁니다.

> 최신화 일자: 2026-12-24

## 프로젝트 개요

**nachocode Developer Hub**(<https://developer.nachocode.io>)는 nachocode 앱 빌더의 개발자 문서 사이트입니다. Docusaurus 3.10 기반이며 가이드, API 레퍼런스, Client SDK, MCP, 릴리즈 노트를 제공합니다. 이 저장소는 **공개(public) 저장소**입니다.

## 명령어

패키지 매니저는 Yarn 4.9.2(`packageManager` 필드), Node.js 20 이상.

| 명령                                                    | 설명                                                |
| ------------------------------------------------------- | --------------------------------------------------- |
| `yarn start`                                            | 개발 서버 (포트 3005)                               |
| `yarn build`                                            | 프로덕션 빌드. postBuild 단계에서 `llms.txt`도 생성 |
| `yarn serve`                                            | 빌드 결과 로컬 서빙 (포트 3005)                     |
| `yarn lint` / `yarn prettier`                           | ESLint 자동 수정 / Prettier 포맷                    |
| `yarn typecheck`                                        | `tsc`. 아래 기존 오류 7개는 무시하고 새 오류만 본다 |
| `yarn clear`                                            | Docusaurus 캐시 삭제                                |
| `npx @redocly/cli lint openapi/nachocode-open-api.yaml` | OpenAPI 명세 검증 (오류 0 유지)                     |

`yarn typecheck`의 기존 오류 7개(main에서도 발생): `src/components/svg/copy-icon.tsx`(3), `src/components/svg/right-line-arrow-icon.tsx`(2), `src/components/common/tag/default-tag.tsx`(2).

## 구조

### 문서 섹션

`sidebars.ts`에 사이드바 5개가 있고, 네비바 순서는 가이드 · API · SDK · MCP · 릴리즈노트입니다.

| 사이드바   | 위치             | 내용                                                                                                                            |
| ---------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `guide`    | `docs/guide/`    | 앱소스, 푸시 알림, 딥링크, 인앱결제, 웹훅, User Agent, 샌드박스 앱, Safe Area, 스토어 ID 확인, FAQ                              |
| `api`      | `docs/api/`      | 푸시 알림(토큰·개인화·토픽·전체) API, 앱 유저(유저 관리·수신 설정) API                                                          |
| `sdk`      | `docs/sdk/`      | 소개·시작하기·TypeScript·React, 네임스페이스, 외부연동 네임스페이스(apple, appsflyer, facebook, firebase, google, kakao, naver) |
| `mcp`      | `docs/mcp/`      | 개요, 연결하기(claude-code, codex, cursor, vscode, claude-ai, chatgpt, other), 제공 기능                                        |
| `releases` | `docs/releases/` | V2(마이너 버전 단위 통합 페이지), V1(SDK, 앱소스 Android·iOS 개별 페이지) 릴리즈 노트                                           |

`docs/temp/`는 공개하지 않는 초안 보관 장소입니다(`.gitignore`의 `temp*`).

### 릴리즈 노트 버전 규칙 (V2부터)

- 메이저·마이너 버전은 SDK·iOS·Android가 함께 올리고, 패치 버전은 플랫폼별로 따로 올린다.
- 릴리즈 노트는 마이너 버전 단위로 한 페이지(`docs/releases/v2/release-v-2-<minor>.md`)를 만든다. 구성은 상단 소개·플랫폼별 최신 버전 표 → `## 한눈에 보기`(구조 개편·새로운 기능·호환성) → `## SDK` · `## iOS` · `## Android` → `## 업데이트 방법` 순이다. 해당 마이너에 릴리즈가 없는 플랫폼 섹션은 넣지 않는다.
- 플랫폼 섹션에는 패치 버전을 `### 2.<minor>.<patch> (YY.MM.DD) — 요약 {#<platform>-2-<minor>-<patch>}` 형식으로 최신순으로 쌓고, 그 아래 `####` 소제목의 앵커는 `{#<platform>-2-<minor>-<patch>-<topic>}`처럼 패치 앵커를 접두어로 붙여 겹치지 않게 한다. SDK 패치는 v1 SDK 릴리즈 노트처럼 주요 변경 사항 → 상세(적용 메서드 표·타입 정의·사용 예제) → 기존 코드 점검 권장 순으로 쓴다.
- 새 패치는 해당 마이너 페이지에 추가하고 상단 요약 표와 `docs/releases/v2/intro.md` 목록 표를 갱신한다. 새 마이너는 `sidebars.ts`의 V2 카테고리 맨 앞에 추가한다.
- V1 문서(`docs/releases/v1/**`)는 경로와 구성을 그대로 두고 사이드바의 V1 카테고리 아래에만 둔다.

### 주요 파일

- `docusaurus.config.ts`: 사이트 설정. 한국어 전용(`i18n.defaultLocale: 'ko'`), 라이트 모드 전용, Pretendard 폰트 프리로드, 네비바·푸터, 검색 테마, PWA·llms.txt 플러그인
- `sidebars.ts`: 문서 구조와 내비게이션
- `openapi/nachocode-open-api.yaml`: Open API 명세(OpenAPI 3.1)
- `src/plugins/llms-txt/`: `/llms.txt`, `/llms-full.txt` 생성 플러그인
- `src/components/`: `common/`(analytics, button, image, message, tag, video), `home/`, `svg/`(`BadgeWithVersion` 포함)
- `src/pages/index.tsx`: 랜딩 페이지 / `src/hooks`, `src/utils`: 애널리틱스
- `src/theme/`: 테마 스위즐. `Root.tsx`(루트 래퍼), `MDXComponents.tsx`(최신화·배포 일자 인용문 표시), `Footer/Layout`, `DocCard/Heading/Icon`. 파일을 새로 추가하면 개발 서버를 다시 켜야 반영된다
- `tailwind.config.js`, `src/css/custom.css`(색상 토큰·초기화), `src/css/theme.css`(네비바·사이드바·본문·표·코드 등 Docusaurus 화면 스타일), `src/utils/prism-theme.ts`(코드 색상)
- `i18n/ko/code.json`: 검색 UI 한국어 문구
- `.github/workflows/`: `main` push → 개발 배포, `prod` push → 운영 배포(GitHub Pages)

## 작업 규칙

### 공개 저장소 원칙

- 비공개 저장소 이름이나 "서버 코드와 대조한 결과", "서버에는 있지만 문서에는 없다" 같은 서술을 문서·명세·README·생성 파일에 쓰지 않는다.
- 사이드바에서 뺀 문서(예: `docs/sdk/namespaces/refresh.md`)와 공개 문서에 없는 API 필드는 일부러 숨긴 것이다. 사이드바·문서·OpenAPI·llms.txt에 다시 넣지 않는다.
- 튜토리얼은 가이드(`docs/guide/`)에 넣지 않는다. 별도로 구축할 예정이며 초안은 `docs/temp/`에 둔다.
- git 커밋·푸시·PR은 담당자가 직접 한다. 요청받지 않으면 작업 트리만 수정한다.

### 문서 작성

- 새 문서는 알맞은 `docs/` 하위 폴더에 만들고 `sidebars.ts`에 등록한다.
- 기존 한국어 문서의 형식을 따른다: 프론트매터(`sidebar_label`, `description`, `keywords`, `image`), 썸네일(`ThumbnailImage`), `> 🔔 **최신화 일자:** YYYY-MM-DD`, 소개 → 구현 방법 → 코드 예시 → 플랫폼(Android/iOS) 주의 사항.
- 문서를 고치면 최신화 일자를 갱신하고, API 문서라면 OpenAPI 명세도 같이 맞춘다.
- 영상은 nachocode 유튜브 채널(<https://www.youtube.com/@nachocode-official>) 영상을 `<YouTubePlayer id='..' title='..' caption='..' />`로 **한 줄에** 넣는다. 쇼츠는 `vertical`을 붙인다. 여러 줄로 쓴 JSX는 llms.txt 정제에서 태그가 벗겨지지 않아 원문이 그대로 남는다.
- `docs/api/push/integrated.endpoints.md`(통합 푸시 전송)는 작성 중인 초안이라 main에 두지 않고 `docs/integrated-push` 브랜치(워크트리 `../nachocode-developer-hub-integrated-push`)에서 작업한다. 공개 전까지 OpenAPI 명세에 넣지 않는다.

### 컴포넌트

- TypeScript로 작성하고 `src/components/`의 기존 패턴을 따른다.
- ESLint·Prettier 설정을 지키고 Tailwind CSS로 반응형을 유지한다.
- 색은 `custom.css`의 토큰(`--brand-*`, `--neutral-*`, `--semantic-*`)이나 Tailwind의 `brand`·`neutral` 색을 쓴다. 흰 배경의 작은 글자에는 `#F96D32` 대신 `--nacho-accent-text`를 쓴다(명도 대비).
- 썸네일은 단색 배경 이미지로 만든다. 배경이 `#f8f8f8`이 아니면 `thumbnail-image.tsx`의 `BACKGROUNDS`에 색을 추가한다.

## MCP 인덱스와 OpenAPI 명세

nachocode MCP 서버가 이 사이트의 문서와 명세를 색인합니다. 아래 항목을 바꾸면 MCP가 깨집니다.

### MCP 인덱스가 의존하는 것

- 파일 경로(`docs/<path>.md` → `/docs/<path>`), 제목의 명시적 앵커 `{#anchor}`, 프론트매터 키(`description`, `keywords`, `sidebar_label`), `sidebars.ts` 구조.
- 기존 파일을 옮기거나 이름을 바꾸지 않는다. 기존 앵커를 바꾸지 않는다. 사이드바 항목의 위치를 바꾸지 않는다(새 항목 추가만 허용).
- `<BadgeWithVersion type=".." version="v.." />` 배지와 `> 🔔 **최신화 일자:**` 표기는 형식을 유지한다.
- `docs/api/push/v2/endpoints.md`는 사이드바에 없지만 `POST /api/push/v2/nacho-topic`의 유일한 문서다. 삭제하지 않는다.

### Open API 명세

- 위치: `openapi/nachocode-open-api.yaml` (OpenAPI 3.1). redocly lint 오류 0을 유지한다.
- **공개 문서(`docs/api/**`)에 있는 내용만** 담는다. 문서에 없는 엔드포인트·필드는 넣지 않는다(MCP 대화로 내부 정보가 나가면 안 된다).
- 확장 필드 규약 (MCP 서버가 읽으므로 이름을 바꾸지 않는다):
  - `x-nachocode-limit`: 오퍼레이션 단위 한도. 예 `{ "userIds": 500 }`
  - `x-nachocode-cost`: 서버 액션 비용. 예 `{ "serverActionPerUser": 0.5 }`
  - `x-nachocode-since`: 필요한 앱소스·SDK 최소 버전. 예 `{ "appSource": "1.5.0" }`
  - `x-nachocode-notes`: 문서의 보충 설명·주의 사항 (문자열 배열)
  - `x-nachocode-doc`: 해당 오퍼레이션을 설명하는 허브 페이지 URL (앵커 포함)
  - 에러 코드 전체 표: `components.x-nachocode-error-codes`

### MCP 문서 출시 전 남은 일

- `docs/mcp/intro.md`, `docs/mcp/features.md`의 `:::caution 준비 중` 블록 제거
- 개인정보처리방침 URL 교체
- `static/img/docs/thumbnails/MCP/` 썸네일 추가 (현재 임시 이미지 사용)
- MCP 랜딩 페이지는 디자이너 시안이 나온 뒤 별도로 만든다.

### llms.txt · 사이트 검색

- `/llms.txt`, `/llms-full.txt`는 `src/plugins/llms-txt/`가 `yarn build`의 postBuild 단계에서 생성한다. 정제 규칙은 저장소 루트의 `KNOWLEDGE_CLEANING_RULES.md`(`.gitignore` 대상, 정본은 MCP 저장소)를 따르며, MCP 인덱서와 같아야 하므로 바꾸려면 MCP 담당자와 합의한다.
- 제외 대상: `docs/temp/**`, `unlisted`·`draft` 문서, 사이드바 밖 문서. 사이드바 밖 예외는 `ORPHAN_ALLOWLIST`(`api/push/v2/endpoints`만)로 관리한다.
- 릴리즈 노트는 `llms-full.txt`에 플랫폼별 최신 3개 버전만 전문을 싣는다.
- 사이트 검색은 `@easyops-cn/docusaurus-search-local`을 `docusaurus.config.ts`의 `themes`에 등록해 쓴다. 릴리즈 노트 개별 페이지(`release-v-*`)는 검색 인덱스에서 제외하고 intro 목록만 남긴다. 네비바 검색 위치는 기존 디자인을 해치지 않게 둔다.
- MCP 인덱스는 당분간 담당자가 로컬에서 빌드한다. 배포 워크플로우에 MCP 연동 단계를 넣지 않는다.

## 환경 메모

- `.gitignore`가 `CLAUDE.md`, `.claude`, `temp*`(`docs/temp/` 포함), `KNOWLEDGE_CLEANING_RULES.md`, `ANALYTICS_SETUP.md`를 제외한다.
- Windows 콘솔이 cp949라 Python 출력 시 `PYTHONIOENCODING=utf-8`이 필요하다.
