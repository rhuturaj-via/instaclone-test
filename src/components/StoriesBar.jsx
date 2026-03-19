import { motion } from 'framer-motion';
import clsx from 'clsx';
import { Radio } from 'lucide-react';

export default function StoriesBar({ stories = [] }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/20">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Stories</p>
          <p className="text-sm text-white/60">Fresh moments from creators you follow.</p>
        </div>
        <button className="min-h-[44px] rounded-full bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/15">
          Watch all
        </button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.3 }}
            className="min-w-[84px] text-center"
          >
            <div
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-full p-[3px]"
              style={{ background: `linear-gradient(135deg, ${story.accentColor}, #f43f5e)` }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-ink-950 bg-ink-900">
                <img src={story.avatar} alt={story.username} className="h-full w-full object-cover" />
                {story.isLive && (
                  <span className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    <Radio className="h-3 w-3" /> Live
                  </span>
                )}
              </div>
            </div>
            <p className={clsx('mt-2 truncate text-sm font-medium', story.isLive ? 'text-white' : 'text-white/75')}>
              {story.username}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
