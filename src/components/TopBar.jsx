import { Bell, MessageCircle, PlusSquare } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-ink-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-plum-300/80">Instaclone</p>
          <h1 className="text-2xl font-extrabold tracking-tight">For the moments that glow.</h1>
        </div>
        <div className="flex items-center gap-2">
          {[PlusSquare, Bell, MessageCircle].map((Icon, index) => (
            <button
              key={index}
              type="button"
              aria-label="Quick action"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-white/10"
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
