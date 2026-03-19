import { Compass, House, Search, UserRound, Video } from 'lucide-react';

const items = [
  { label: 'Home', icon: House, active: true },
  { label: 'Search', icon: Search },
  { label: 'Reels', icon: Video },
  { label: 'Explore', icon: Compass },
  { label: 'Profile', icon: UserRound },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-ink-950/95 px-2 py-2 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-1">
        {items.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            type="button"
            className={`flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-2xl px-2 py-2 text-xs font-medium transition ${
              active ? 'bg-white text-ink-950' : 'text-white/65 hover:bg-white/5'
            }`}
          >
            <Icon className="mb-1 h-5 w-5" />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
