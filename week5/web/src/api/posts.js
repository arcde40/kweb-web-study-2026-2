// 서버의 /posts API를 부르는 함수들입니다.
// 화면 컴포넌트는 fetch를 직접 쓰지 않고 이 파일의 함수만 부릅니다.
// (4주차 서버의 store/posts.js와 같은 자리: 바깥 세계와의 경계)

async function request(path, options = {}) {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const body = await res.json();
  // 명세: 에러 응답은 { "error": "메시지" }
  if (!res.ok) throw new Error(body.error || '요청에 실패했습니다');
  return body;
}

export function getPosts() {
  return request('/posts');
}

export function createPost({ author, content }) {
  return request('/posts', { method: 'POST', body: JSON.stringify({ author, content }) });
}

export function deletePost(id) {
  return request(`/posts/${id}`, { method: 'DELETE' });
}
