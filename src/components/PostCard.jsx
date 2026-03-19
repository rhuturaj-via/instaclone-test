import { useState } from 'react';
import { Heart, MapPin, MessageCircle, MoreHorizontal, Send, Bookmark } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import clsx from 'clsx';

export default function PostCard({ post, onLike, onComment }) {
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submitComment = async (event) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    await onComment(post.id, comment.trim());
    setComment('');
    setSubmitting(false);
  };

  return (
    <article className="overflow-hidden rounded-[28px] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-glow">
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <img src={post.user.avatarUrl} alt={post.user.username} className="h-11 w-11 rounded-full object-cover" />
          <div>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-ink-900">{post.user.username}</p>
              {post.user.verified && <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-600">Verified</span>}
            </div>
            {post.location && (
              <p className="flex items-center gap-1 text-sm text-ink-500">
                <MapPin className="h-3.5 w-3.5" />
                {post.location}
              </p>
            )}
          </div>
        </div>
        <button type="button" aria-label="More options" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-ink-500 hover:bg-ink-100">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      <img src={post.imageUrl} alt={post.caption} className="h-[320px] w-full object-cover sm:h-[420px]" />

      <div className="space-y-4 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onLike(post.id)}
              className={clsx('flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition', 'bg-brand-50 text-brand-600 hover:bg-brand-100')}
            >
              <Heart className="h-5 w-5" />
            </button>
            <button type="button" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-ink-100 text-ink-700 transition hover:bg-ink-200">
              <MessageCircle className="h-5 w-5" />
            </button>
            <button type="button" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-ink-100 text-ink-700 transition hover:bg-ink-200">
              <Send className="h-5 w-5" />
            </button>
          </div>
          <button type="button" className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-ink-100 text-ink-700 transition hover:bg-ink-200">
            <Bookmark className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-ink-900">{post.likes.toLocaleString()} likes</p>
          <p className="text-base leading-relaxed text-ink-700">
            <span className="mr-2 font-semibold text-ink-900">{post.user.username}</span>
            {post.caption}
          </p>
          <div className="space-y-1 text-sm text-ink-600">
            {post.comments.map((item) => (
              <p key={item.id}>
                <span className="mr-2 font-semibold text-ink-900">{item.username}</span>
                {item.text}
              </p>
            ))}
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-500">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
        </div>

        <form onSubmit={submitComment} className="flex items-center gap-3 rounded-full bg-ink-50 px-4 py-2">
          <input
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Add a comment..."
            className="min-h-[44px] flex-1 bg-transparent text-base text-ink-900 outline-none placeholder:text-ink-400"
          />
          <button
            type="submit"
            disabled={submitting || !comment.trim()}
            className="min-h-[44px] rounded-full bg-brand-500 px-4 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-brand-200"
          >
            Post
          </button>
        </form>
      </div>
    </article>
  );
}
