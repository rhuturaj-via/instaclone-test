import { Compass, HeartHandshake, Sparkles } from 'lucide-react';

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-ink-50 p-4 text-center">
      <p className="text-xl font-bold text-ink-900">{value}</p>
      <p className="mt-1 text-sm text-ink-500">{label}</p>
    </div>
  );
}

export default function Sidebar({ profile, suggestions = [] }) {
  return (
    <aside className="space-y-5">
      <section className="rounded-[28px] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-4">
          <img src={profile.avatarUrl} alt={profile.username} className="h-16 w-16 rounded-full object-cover" />
          <div>
            <p className="text-lg font-bold text-ink-900">{profile.fullName}</p>
            <p className="text-sm text-ink-500">@{profile.username}</p>
          </div>
        </div>
        <p className="mt-4 text-base leading-relaxed text-ink-600">{profile.bio}</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <Stat label="Posts" value={profile.postsCount} />
          <Stat label="Followers" value={`${Math.round(profile.followers / 1000)}k`} />
          <Stat label="Following" value={profile.following} />
        </div>
      </section>

      <section className="rounded-[28px] bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 p-5 text-white shadow-glow">
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5" />
          <p className="text-sm font-semibold uppercase tracking-[0.25em]">Creator mode</p>
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight">Share your next drop</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          Draft a reel, post a carousel, or tease a story with a bold cover image.
        </p>
        <button type="button" className="mt-5 min-h-[44px] rounded-full bg-white px-5 text-sm font-semibold text-brand-600 transition hover:bg-white/90">
          Create post
        </button>
      </section>

      <section className="rounded-[28px] bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-ink-900">Suggested for you</h3>
          <Compass className="h-5 w-5 text-brand-500" />
        </div>
        <div className="space-y-4">
          {suggestions.map((user) => (
            <div key={user.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <img src={user.avatarUrl} alt={user.username} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-ink-900">{user.username}</p>
                  <p className="text-sm text-ink-500">{user.followers.toLocaleString()} followers</p>
                </div>
              </div>
              <button type="button" className="min-h-[44px] rounded-full bg-ink-100 px-4 text-sm font-semibold text-ink-700 transition hover:bg-ink-200">
                Follow
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <HeartHandshake className="h-5 w-5 text-brand-500" />
          <h3 className="text-lg font-bold text-ink-900">Daily vibe</h3>
        </div>
        <p className="mt-3 text-base leading-relaxed text-ink-600">
          Post something textured, bright, and personal. Your audience is loving behind-the-scenes moments today.
        </p>
      </section>
    </aside>
  );
}
