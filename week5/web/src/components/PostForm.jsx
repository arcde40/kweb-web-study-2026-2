import { useState } from 'react';

// 글쓰기 폼: 작성자, 내용, 등록 버튼
export default function PostForm({ onSubmit }) {
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const isEmpty = content.trim() === '';

  async function handleSubmit(event) {
    event.preventDefault();
    const ok = await onSubmit({ author, content });
    if (ok) setContent('');
  }

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <input
        aria-label="작성자"
        placeholder="작성자"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <textarea
        aria-label="내용"
        placeholder="방명록을 남겨주세요"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      {/* 명세: content가 비면 안 됨. 화면에서도 미리 막습니다. */}
      <button type="submit" disabled={isEmpty}>
        등록
      </button>
    </form>
  );
}
