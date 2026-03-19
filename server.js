import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/feed', async (req, res) => {
  try {
    const [stories, posts, profile, suggestions] = await Promise.all([
      prisma.story.findMany({
        include: { user: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.post.findMany({
        include: {
          user: true,
          comments: {
            orderBy: { createdAt: 'asc' },
            take: 2,
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.findFirst({ where: { username: 'lina.studio' } }),
      prisma.user.findMany({
        where: { username: { not: 'lina.studio' } },
        take: 3,
        orderBy: { followers: 'desc' },
      }),
    ]);

    const stats = {
      posts: await prisma.post.count(),
      creators: await prisma.user.count(),
      engagement: posts.reduce((sum, post) => sum + post.likes + post.commentsCount, 0),
    };

    res.json({ stories, posts, profile, suggestions, stats });
  } catch (error) {
    console.error('Feed error:', error.message);
    res.status(500).json({ error: 'Unable to load feed.' });
  }
});

app.post('/api/posts/:id/like', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const post = await prisma.post.update({
      where: { id },
      data: { likes: { increment: 1 } },
    });
    res.json(post);
  } catch (error) {
    console.error('Like error:', error.message);
    res.status(500).json({ error: 'Unable to like post.' });
  }
});

app.post('/api/posts/:id/comments', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { username, text } = req.body;

    if (!username || !text) {
      return res.status(400).json({ error: 'username and text are required.' });
    }

    const comment = await prisma.comment.create({
      data: {
        postId: id,
        username,
        text,
      },
    });

    await prisma.post.update({
      where: { id },
      data: { commentsCount: { increment: 1 } },
    });

    return res.status(201).json(comment);
  } catch (error) {
    console.error('Comment error:', error.message);
    return res.status(500).json({ error: 'Unable to add comment.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server listening on port 3001');
});
