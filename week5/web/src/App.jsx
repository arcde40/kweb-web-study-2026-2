import { useEffect, useState } from 'react';
import { getPosts, createPost, deletePost } from './api/posts';
import PostForm from './components/PostForm';
import PostList from './components/PostList';

export default function App() {
  // 화면이 기억하는 것(상태): 글 목록, 에러 메시지
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  // 처음 화면이 뜰 때 한 번 목록을 불러옵니다.
  useEffect(() => {
    getPosts().then(setPosts).catch((e) => setError(e.message));
  }, []);

  async function handleCreate(post) {
    try {
      const created = await createPost(post);
      setPosts((prev) => [...prev, created]);
      setError('');
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  async function handleDelete(id) {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <main>
      <h1>KWEB 방명록</h1>
      <PostForm onSubmit={handleCreate} />
      {error && <p role="alert" className="error">{error}</p>}
      <PostList posts={posts} onDelete={handleDelete} />
    </main>
  );
}
