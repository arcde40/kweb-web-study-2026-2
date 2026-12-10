# 5주차 실습 가이드

4주차 결과물(또는 이 샘플의 `server/`)에서 시작합니다.

## 0. 서버 켜기

```bash
cd server
npm install
npm start          # http://localhost:3000
```

MariaDB 준비는 4주차와 같습니다. (`server/` 안의 접속 정보, `kweb_test` DB)

## 1. 화면 명세 쓰기

`spec.md`에 화면과 화면 구조 섹션을 먼저 채웁니다. 이 샘플의 `spec.md`를 참고하세요.

- 한 페이지에 무엇이 보이는가
- 빈 글, 서버 에러일 때 화면은 어떻게 반응하는가
- 파일은 어떻게 나누는가 (서버 호출은 어디에만 두는가)

## 2. 주문하기

[prompts/01-screen.md](prompts/01-screen.md)를 참고해서 AI에게 화면을 부탁합니다.

## 3. 확인하기

```bash
cd web
npm install
npm run dev        # http://localhost:5173
```

- 글이 보이는가, 화면에서 쓴 글이 목록에 붙는가, 삭제가 되는가
- 내용이 비어 있으면 등록 버튼이 막히는가
- 서버를 끄고 다시 켜도 글이 남는가 (4주차의 약속이 화면에서도 지켜지는가)
- 내용에 `<img src=x onerror=alert(1)>`을 써도 알림창이 뜨지 않고 글자로 보이는가

```bash
npm test           # 서버 없이 화면 테스트 (prompts/02-fake-api-test.md)
```

## 4. PR

바뀐 파일이 `web/`와 `spec.md` 정도인지 보고 Pull Request를 만듭니다.

## 막혔을 때

| 증상 | 볼 곳 |
| --- | --- |
| 콘솔에 CORS 에러 | [prompts/03-cors.md](prompts/03-cors.md) |
| 목록이 비어 있음 | 서버가 켜져 있는지, `curl localhost:3000/posts` |
| 화면 테스트가 서버를 찾음 | api가 가짜로 바뀌었는지 (`vi.mock`) |
