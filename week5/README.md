# 5주차 샘플: 방명록 화면 (React) + 서버 (Express + MariaDB)

4주차 샘플을 `server/`로 옮기고, 같은 API 명세로 `web/`에 React 화면을 붙인 버전입니다.
`server/`는 4주차와 같고, 한 줄도 바뀌지 않았습니다.

![화면](docs/screen.png)

## 실행

```bash
# 터미널 1: 서버
cd server && npm install && npm start     # http://localhost:3000

# 터미널 2: 화면
cd web && npm install && npm run dev      # http://localhost:5173
```

브라우저에서 http://localhost:5173 을 엽니다.
화면의 `/posts` 요청은 Vite proxy가 서버(3000번)로 넘겨줍니다. (`web/vite.config.js`)
서버가 다른 주소에 있다면 `API_URL=http://주소:3000 npm run dev`.

## 테스트

```bash
cd server && npm test    # API 테스트 (kweb_test DB, 4주차와 같음)
cd web && npm test       # 화면 테스트 (가짜 api, 서버 없이)
```

## 구조

```
spec.md                    API + 화면 명세
PRACTICE.md                실습 순서와 확인 방법
prompts/                   AI에게 줄 프롬프트
server/                    4주차와 같음
web/
├── index.html
├── vite.config.js         /posts → localhost:3000 proxy
└── src/
    ├── main.jsx
    ├── App.jsx            상태: 글 목록, 에러 메시지
    ├── api/posts.js       서버 호출은 여기에만 (경계)
    ├── components/
    │   ├── PostForm.jsx   글쓰기
    │   └── PostList.jsx   목록
    └── App.test.jsx       가짜 api로 화면 테스트
```
