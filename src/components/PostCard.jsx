import clsx from 'clsx';
import { formatDistanceToNow } from 'date-fns';
import { Bookmark, Heart, MapPin, MessageCircle, Send, BadgeCheck } from 'lucide-react';

export default function PostCard({ post, index, onLike, onSave }) {
  return (
    <article className="overflow-hidden rounded-[28px] border border-white/10 bg-white/5 shadow-lg shadow-black/20">
      <div className="flex items-center gap-3 p-4">
        <img src={post.user.avatarUrl} alt={post.user.username} className="h-12 w-12 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <p className="truncate font-semibold text-white">{post.user.username}</p>
            {post.user.verified && <BadgeCheck className="h-4 w-4 text-plum-300" />}
          </div>
          <div className="flex items-center gap-1 text-sm text-white/60">
            <MapPin className="h-3.5 w-3.5" />
            <span className="truncate">{post.location}</span>
          </div>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/70">#{index + 1}</span>
      </div>

      <img src={post.imageUrl} alt={post.caption} className="h-[320px] w-full object-cover sm:h-[420px]" />

      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {[Heart, MessageCircle, Send].map((Icon, iconIndex) => (
              <button
                key={iconIndex}
                type="button"
                aria-label="Post action"
                onClick={Icon === Heart ? () => onLike(post.id) : undefined}
                className={clsx(
                  'flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition',
                  Icon === Heart && post.likedByUser ? 'bg-coral-500/20 text-coral-300' : 'bg-white/5 text-white hover:bg-white/10'
                )}
              >
                <Icon className="h-5 w-5" fill={Icon === Heart && post.likedByUser ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Save post"
            onClick={() => onSave(post.id)}
            className={clsx(
              'flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition',
              post.savedByUser ? 'bg-plum-500/20 text-plum-300' : 'bg-white/5 text-white hover:bg-white/10'
            )}
          >
            <Bookmark className="h-5 w-5" fill={post.savedByUser ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold text-white">{post.likes.toLocaleString()} likes</p>
          <p className="text-base leading-relaxed text-white/85">
            <span className="mr-2 font-semibold text-white">{post.user.username}</span>
            {post.caption}
          </p>
          <p className="text-sm text-white/55">View all {post.comments} comments</p>
          <p className="text-xs uppercase tracking-[0.25em] text-white/40">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </p>
        </div>
      </div>
    </article>
  );
}
