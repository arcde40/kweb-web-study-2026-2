# CORS 에러가 났을 때

브라우저 콘솔에 이런 메시지가 보이면 씁니다.

```
Access to fetch at 'http://localhost:3000/posts' from origin 'http://localhost:5173'
has been blocked by CORS policy
```

```
화면(5173)에서 서버(3000)로 요청하다 CORS 에러가 나.
개발 중에는 vite proxy로 해결해주고, 서버 코드는 건드리지 마.
```

- 서버에 `cors()`를 붙여도 동작은 합니다. 다만 아무 사이트나 우리 서버를 부를 수 있게 열어버리기 쉬워서, 무엇을 고를지는 내가 정하고 spec.md 결정 기록에 남깁니다.
