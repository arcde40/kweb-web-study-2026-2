// 글 목록: 작성자, 내용, 삭제 버튼
export default function PostList({ posts, onDelete }) {
  if (posts.length === 0) {
    return <p className="empty">아직 글이 없습니다.</p>;
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.id}>
          <strong>{post.author || '익명'}</strong>
          {/* React는 글 내용을 그냥 글자로 보여줍니다. <script>를 써도 실행되지 않아요. */}
          <p>{post.content}</p>
          <button type="button" onClick={() => onDelete(post.id)}>
            삭제
          </button>
        </li>
      ))}
    </ul>
  );
}
