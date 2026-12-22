const express = require('express');

const app = express();
app.use(express.json());

let posts = [];
let nextId = 1;

app.get('/posts', (req, res) => {
  res.status(200).json(posts);
});

app.post('/posts', (req, res) => {
  const { author, content } = req.body || {};

  if (typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({ error: 'content is required' });
  }

  const post = {
    id: nextId++,
    author: typeof author === 'string' && author.trim() !== '' ? author.trim() : 'anonymous',
    content: content.trim(),
  };

  posts.push(post);
  res.status(201).json(post);
});

app.delete('/posts/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'post not found' });
  }

  posts.splice(index, 1);
  res.status(204).send();
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'invalid json' });
  }
  console.error(err);
  res.status(500).json({ error: 'internal server error' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});