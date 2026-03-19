import { Bell, MessageCircle, PlusSquare } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-500">Instaclone</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">For you</h1>
        </div>
        <div className="flex items-center gap-2">
          {[PlusSquare, Bell, MessageCircle].map((Icon, index) => (
            <button
              key={index}
              type="button"
              aria-label="toolbar action"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-ink-100 text-ink-700 transition hover:bg-brand-100 hover:text-brand-600"
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
