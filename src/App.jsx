import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { AlertCircle, LoaderCircle, Sparkles, TrendingUp } from 'lucide-react';
import TopBar from './components/TopBar';
import ProfileHero from './components/ProfileHero';
import StoryStrip from './components/StoryStrip';
import PostCard from './components/PostCard';
import BottomNav from './components/BottomNav';

export default function App() {
  const [feed, setFeed] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadFeed = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/feed');
      setFeed(response.data);
    } catch (err) {
      setError('Could not load the feed right now. Try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFeed();
  }, []);

  const updatePostInFeed = (updatedPost) => {
    setFeed((current) => ({
      ...current,
      posts: current.posts.map((post) => (post.id === updatedPost.id ? updatedPost : post)),
      stats: {
        ...current.stats,
        engagement: current.posts.reduce((sum, post) => {
          const item = post.id === updatedPost.id ? updatedPost : post;
          return sum + item.likes + item.comments;
        }, 0),
      },
    }));
  };

  const handleLike = async (postId) => {
    const previous = feed;
    setFeed((current) => ({
      ...current,
      posts: current.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              likedByUser: !post.likedByUser,
              likes: post.likes + (post.likedByUser ? -1 : 1),
            }
          : post
      ),
    }));

    try {
      const { data } = await axios.post(`/api/posts/${postId}/like`);
      updatePostInFeed(data);
    } catch (err) {
      setFeed(previous);
      setError('Could not update your like right now.');
    }
  };

  const handleSave = async (postId) => {
    const previous = feed;
    setFeed((current) => ({
      ...current,
      posts: current.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              savedByUser: !post.savedByUser,
            }
          : post
      ),
    }));

    try {
      const { data } = await axios.post(`/api/posts/${postId}/save`);
      updatePostInFeed(data);
    } catch (err) {
      setFeed(previous);
      setError('Could not save this post right now.');
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 pb-24 md:pb-10">
      <TopBar />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-[32px] border border-white/10 bg-hero-glow px-5 py-8 shadow-glow md:px-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-plum-200">
                <Sparkles className="h-4 w-4" />
                Night-mode social, reimagined
              </p>
              <h2 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl">Share stories, scroll beauty, stay inspired.</h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
                A polished Instagram-style experience with immersive cards, creator stories, and a feed that feels alive on every screen.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 self-stretch md:w-[320px]">
              {[
                { label: 'Daily posts', value: '128', icon: TrendingUp },
                { label: 'Live stories', value: '24', icon: Sparkles },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-2xl bg-white/8 p-4">
                  <Icon className="mb-3 h-5 w-5 text-plum-300" />
                  <p className="text-2xl font-bold text-white">{value}</p>
                  <p className="text-sm text-white/60">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {loading ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border border-white/10 bg-white/5 text-center">
            <LoaderCircle className="mb-4 h-10 w-10 animate-spin text-plum-300" />
            <p className="text-lg font-semibold text-white">Loading your feed</p>
            <p className="mt-2 text-white/60">Pulling in stories, posts, and creator stats.</p>
          </div>
        ) : error ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border border-coral-400/30 bg-coral-500/10 px-6 text-center">
            <AlertCircle className="mb-4 h-10 w-10 text-coral-300" />
            <p className="text-lg font-semibold text-white">Something went wrong</p>
            <p className="mt-2 max-w-md text-white/70">{error}</p>
            <button
              type="button"
              onClick={loadFeed}
              className="mt-5 min-h-[44px] rounded-full bg-white px-5 py-3 text-base font-semibold text-ink-950 transition hover:brightness-110"
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <ProfileHero profile={feed.profile} stats={feed.stats} />
            <StoryStrip stories={feed.stories} />
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="space-y-6">
                {feed.posts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.35 }}
                  >
                    <PostCard post={post} index={index} onLike={handleLike} onSave={handleSave} />
                  </motion.div>
                ))}
              </div>

              <aside className="hidden h-fit rounded-[28px] border border-white/10 bg-white/5 p-5 lg:block">
                <p className="text-sm uppercase tracking-[0.3em] text-plum-300">Trending now</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">What creators are posting</h3>
                <div className="mt-5 space-y-4">
                  {[
                    ['#nightshoot', '12.4k posts'],
                    ['#coffeecorners', '8.1k posts'],
                    ['#fitcheck', '18.9k posts'],
                    ['#weekendescape', '6.7k posts'],
                  ].map(([tag, count]) => (
                    <div key={tag} className="rounded-2xl bg-white/6 p-4">
                      <p className="text-base font-semibold text-white">{tag}</p>
                      <p className="mt-1 text-sm text-white/55">{count}</p>
                    </div>
                  ))}
                </div>
              </aside>
            </section>
          </>
        )}
      </main>
      <BottomNav />
    </div>
  );
}
