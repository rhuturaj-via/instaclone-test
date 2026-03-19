import { Bell, Heart, MessageCircle, PlusSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="sticky top-0 z-20 border-b border-white/10 bg-ink-950/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-200">Instaclone</p>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">Your visual world, remixed.</h1>
        </div>
        <div className="flex items-center gap-2">
          {[PlusSquare, Heart, MessageCircle, Bell].map((Icon, index) => (
            <button
              key={index}
              type="button"
              aria-label="header action"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-white/10"
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
    </motion.header>
  );
}
