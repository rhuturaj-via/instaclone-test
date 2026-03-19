import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/feed', async (req, res) => {
  try {
    const [stories, posts, profile] = await Promise.all([
      prisma.story.findMany({
        include: { user: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.post.findMany({
        include: { user: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.findFirst({ where: { username: 'lina.studio' } }),
    ]);

    const stats = {
      posts: await prisma.post.count(),
      creators: await prisma.user.count(),
      engagement: posts.reduce((sum, post) => sum + post.likes + post.comments, 0),
    };

    res.json({ stories, posts, profile, stats });
  } catch (error) {
    console.error('Feed error:', error.message);
    res.status(500).json({ error: 'Unable to load feed.' });
  }
});

app.post('/api/posts/:id/like', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({ where: { id } });

    if (!existing) {
      return res.status(404).json({ error: 'Post not found.' });
    }

    const post = await prisma.post.update({
      where: { id },
      data: {
        likes: { increment: existing.likedByUser ? -1 : 1 },
        likedByUser: !existing.likedByUser,
      },
      include: { user: true },
    });

    res.json(post);
  } catch (error) {
    console.error('Like error:', error.message);
    res.status(500).json({ error: 'Unable to update like.' });
  }
});

app.post('/api/posts/:id/save', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const existing = await prisma.post.findUnique({ where: { id } });

    if (!existing) {
      return res.status(404).json({ error: 'Post not found.' });
    }

    const post = await prisma.post.update({
      where: { id },
      data: { savedByUser: !existing.savedByUser },
      include: { user: true },
    });

    res.json(post);
  } catch (error) {
    console.error('Save error:', error.message);
    res.status(500).json({ error: 'Unable to update save.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(port, () => {
  console.log(`Server listening on ${port}`);
});
