import { motion } from 'framer-motion';

export default function StoryStrip({ stories = [] }) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-glow">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Stories</p>
          <p className="text-sm text-white/60">Fresh drops from creators you follow.</p>
        </div>
        <button type="button" className="min-h-[44px] rounded-full bg-white/10 px-4 text-sm font-medium text-white transition hover:bg-white/15">
          Watch all
        </button>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06, duration: 0.35 }}
            className="min-w-[88px]"
          >
            <div className="rounded-full bg-gradient-to-br from-gold-400 via-coral-500 to-plum-500 p-[3px]">
              <img src={story.user.avatarUrl} alt={story.user.username} className="h-20 w-20 rounded-full object-cover" />
            </div>
            <p className="mt-2 truncate text-center text-sm font-medium text-white">{story.user.username}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
