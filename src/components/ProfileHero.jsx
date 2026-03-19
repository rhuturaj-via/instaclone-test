import { Grid2x2, Users, Zap } from 'lucide-react';

export default function ProfileHero({ profile, stats }) {
  if (!profile || !stats) return null;

  const statItems = [
    { label: 'Posts', value: stats.posts, icon: Grid2x2 },
    { label: 'Creators', value: stats.creators, icon: Users },
    { label: 'Engagement', value: `${Math.round(stats.engagement / 100) / 10}k`, icon: Zap },
  ];

  return (
    <section className="overflow-hidden rounded-[32px] bg-gradient-to-br from-ink-900 via-accent-500 to-brand-500 p-5 text-white shadow-glow md:p-6">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img src={profile.avatarUrl} alt={profile.username} className="h-20 w-20 rounded-[24px] object-cover ring-2 ring-white/40" />
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/70">Featured creator</p>
            <h2 className="text-2xl font-bold tracking-tight text-white">{profile.fullName}</h2>
            <p className="text-base text-white/80">@{profile.username}</p>
          </div>
        </div>
        <button
          type="button"
          className="min-h-[44px] rounded-full bg-white px-5 py-3 text-base font-semibold text-brand-600 transition hover:brightness-110 active:scale-[0.98]"
        >
          Follow creator
        </button>
      </div>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">{profile.bio}</p>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {statItems.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl bg-white/10 p-4">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white">
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-sm text-white/70">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
