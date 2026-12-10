# 방명록 화면 만들기

`spec.md`의 화면, 화면 구조 섹션을 먼저 채운 뒤에 씁니다.

```
spec.md의 API와 화면 섹션대로 web/ 에 React(Vite) 화면을 만들어줘.

- 서버 호출은 src/api/posts.js 에만 두고, 컴포넌트는 그 함수만 부르게
- 컴포넌트는 App, PostForm, PostList 로 나눠줘
- /posts 요청은 vite proxy로 localhost:3000 에 넘겨줘
  화면 코드에 서버 주소를 직접 쓰지 마
- 에러는 서버가 준 { "error" } 메시지를 그대로 보여줘
- dangerouslySetInnerHTML 은 쓰지 마
- server/ 는 건드리지 마
```

- 화면도 서버처럼 "무엇을 지킬지"를 확인할 수 있는 문장으로 씁니다.
- 파일 목록을 보면 `api/posts.js`, `components/`가 나뉘었는지 바로 보입니다.
