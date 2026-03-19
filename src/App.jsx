import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { AlertCircle, LoaderCircle, Search } from 'lucide-react';
import TopBar from './components/TopBar';
import StoryStrip from './components/StoryStrip';
import PostCard from './components/PostCard';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import ProfileHero from './components/ProfileHero';

export default function App() {
  const [feed, setFeed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');

  const loadFeed = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/feed');
      setFeed(response.data);
    } catch {
      setError('Could not load your feed right now. Try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const filteredPosts = useMemo(() => {
    if (!feed) return [];
    const value = query.trim().toLowerCase();
    if (!value) return feed.posts;

    return feed.posts.filter((post) =>
      [post.user.username, post.caption, post.location]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(value))
    );
  }, [feed, query]);

  const handleLike = async (postId) => {
    setFeed((current) => ({
      ...current,
      posts: current.posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      ),
    }));

    try {
      await axios.post(`/api/posts/${postId}/like`);
    } catch {
      loadFeed();
    }
  };

  const handleComment = async (postId, text) => {
    try {
      const response = await axios.post(`/api/posts/${postId}/comments`, {
        username: 'you',
        text,
      });

      setFeed((current) => ({
        ...current,
        posts: current.posts.map((post) =>
          post.id === postId
            ? {
                ...post,
                comments: [...post.comments, response.data],
                commentsCount: post.commentsCount + 1,
              }
            : post
        ),
      }));
    } catch {
      setError('Your comment could not be posted. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="flex flex-col items-center gap-4 rounded-[28px] bg-white px-8 py-10 shadow-sm">
          <LoaderCircle className="h-10 w-10 animate-spin text-brand-500" />
          <p className="text-base font-medium text-ink-600">Loading your feed…</p>
        </div>
      </div>
    );
  }

  if (error && !feed) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="max-w-md rounded-[28px] bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto h-10 w-10 text-brand-500" />
          <h2 className="mt-4 text-2xl font-bold text-ink-900">Something went wrong</h2>
          <p className="mt-2 text-base leading-relaxed text-ink-600">{error}</p>
          <button
            onClick={loadFeed}
            className="mt-6 min-h-[44px] rounded-full bg-brand-500 px-6 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-ink-50 to-brand-50/40 pb-24 lg:pb-0">
      <TopBar />
      <main className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 rounded-[32px] bg-gradient-to-br from-ink-900 via-accent-500 to-brand-500 p-6 text-white shadow-glow md:p-8"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">Social, reimagined</p>
          <h2 className="mt-3 max-w-xl text-3xl font-extrabold tracking-tight md:text-5xl">
            A polished Instagram-inspired feed with stories, discovery, and live interactions.
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            Browse visual stories, engage with posts, and explore a creator-first layout designed for mobile and desktop.
          </p>
          <div className="mt-5 flex items-center gap-3 rounded-full bg-white/12 px-4 py-2 backdrop-blur">
            <Search className="h-5 w-5 text-white/70" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search captions, creators, or places"
              className="min-h-[44px] w-full bg-transparent text-base outline-none placeholder:text-white/60"
            />
          </div>
        </motion.section>

        {error && feed ? (
          <p className="mb-4 rounded-2xl bg-brand-100 px-4 py-3 text-sm font-medium text-brand-700">{error}</p>
        ) : null}

        <div className="mb-6 lg:hidden">
          <ProfileHero profile={feed.profile} stats={feed.stats} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="space-y-6">
            <StoryStrip stories={feed.stories} />

            {filteredPosts.length ? (
              filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <PostCard post={post} onLike={handleLike} onComment={handleComment} />
                </motion.div>
              ))
            ) : (
              <div className="rounded-[28px] bg-white p-8 text-center shadow-sm">
                <Search className="mx-auto h-10 w-10 text-brand-500" />
                <h3 className="mt-4 text-2xl font-bold text-ink-900">No posts match your search</h3>
                <p className="mt-2 text-base text-ink-600">Try a creator name, a city, or a word from a caption.</p>
              </div>
            )}
          </section>

          <div className="space-y-6">
            <div className="hidden lg:block">
              <ProfileHero profile={feed.profile} stats={feed.stats} />
            </div>
            <Sidebar profile={feed.profile} suggestions={feed.suggestions} />
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
