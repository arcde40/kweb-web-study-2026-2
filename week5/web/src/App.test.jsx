import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, test, expect, beforeEach } from 'vitest';
import App from './App';
import * as api from './api/posts';

// 진짜 서버 대신 가짜 api를 씁니다. (4주차의 "가짜 저장소"와 같은 아이디어)
// 서버도 DB도 없이, 화면이 명세대로 반응하는지만 확인합니다.
vi.mock('./api/posts');

beforeEach(() => {
  vi.resetAllMocks();
});

test('목록을 불러오면 글이 보인다', async () => {
  // 입력: 서버가 글 하나를 돌려줌
  api.getPosts.mockResolvedValue([{ id: 1, author: '영민', content: '안녕!' }]);
  render(<App />);
  // 기대 결과: 화면에 글이 보임
  expect(await screen.findByText('안녕!')).toBeInTheDocument();
});

test('내용이 비어 있으면 등록 버튼을 누를 수 없다', async () => {
  api.getPosts.mockResolvedValue([]);
  render(<App />);
  // 기대 결과: 버튼 비활성
  expect(await screen.findByRole('button', { name: '등록' })).toBeDisabled();
});

test('서버가 에러를 주면 에러 메시지가 보인다', async () => {
  // 입력: 서버가 400 { "error": "content가 비었습니다" }
  api.getPosts.mockResolvedValue([]);
  api.createPost.mockRejectedValue(new Error('content가 비었습니다'));
  render(<App />);
  await userEvent.type(screen.getByLabelText('내용'), '   x');
  await userEvent.click(screen.getByRole('button', { name: '등록' }));
  // 기대 결과: 에러 문구가 화면에 보임
  expect(await screen.findByRole('alert')).toHaveTextContent('content가 비었습니다');
});
