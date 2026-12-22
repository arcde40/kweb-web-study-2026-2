# 방명록 API 명세 (4주차 업데이트)

3주차 기본 명세를 바탕으로 저장소를 MariaDB로 전환하고 작성 시각(`created_at`)을 추가했습니다.

## 데이터

| 필드 | 타입 | 설명 |
| --- | --- | --- |
| `id` | number | 서버가 붙이는 번호 (1부터 증가, DB PK) |
| `author` | string | 작성자 이름 |
| `content` | string | 글 내용 (비어 있으면 안 됨) |
| `created_at` | string (ISO 8601) / TIMESTAMP | 글이 생성된 시각 (DB `DEFAULT CURRENT_TIMESTAMP`, 서버/DB 재시작 후에도 유지) |

데이터는 MariaDB(`posts` 테이블)에 저장하며, 테스트는 별도 DB(`kweb_test`)를 사용합니다.

## API

| 메서드 | 경로 | 요청 바디 | 성공 | 실패 |
| --- | --- | --- | --- | --- |
| GET | `/posts` | - | 200, 글 목록 (배열, `created_at` 포함) | - |
| POST | `/posts` | `{ "author": string, "content": string }` | 201, 만든 글 (`created_at` 포함) | `content`가 비어 있으면 400 |
| DELETE | `/posts/:id` | - | 204 | 없는 `id`면 404 |

## 구조

- Express를 사용합니다.
- 기능 단위로 파일을 나눕니다. (예: `app.js`, `routes/posts.js`, `store/posts.js`)
- 에러 응답은 `{ "error": "메시지" }` 형태의 JSON으로 보냅니다.
- SQL 쿼리는 파라미터 바인딩(`?`)을 사용합니다.

## 결정 기록

- **질문:** `created_at` 컬럼 타입과 기본값 생성 위치를 어디로 할지
  - 선택지: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP` (DB 자동 생성), `DATETIME` (앱에서 직접 생성)
  - 결정: `TIMESTAMP DEFAULT CURRENT_TIMESTAMP` 선택. 기존 `POST /posts` 요청 바디(`author`, `content`)를 바꾸지 않아도 되고, 서버 재시작이나 누락 걱정 없이 일관된 시각이 기록되기 때문입니다.
- **질문:** 테스트와 실제 실행 DB 분리 방식
  - 결정: 기존 `kweb_db`와 분리된 `kweb_test` DB를 사용하고, `test/posts.test.js`는 수정하지 않습니다.
