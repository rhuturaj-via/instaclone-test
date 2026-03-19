import { motion } from 'framer-motion';
import StoryRing from './StoryRing';

export default function StoryStrip({ stories = [] }) {
  return (
    <section className="rounded-[28px] bg-white p-4 shadow-sm md:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-ink-900">Stories</h3>
          <p className="text-sm text-ink-500">Fresh moments from creators you follow</p>
        </div>
        <button
          type="button"
          className="min-h-[44px] rounded-full bg-ink-100 px-4 text-sm font-medium text-ink-700 transition hover:bg-ink-200"
        >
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
          >
            <StoryRing story={story} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
