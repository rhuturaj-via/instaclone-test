import clsx from 'clsx';

export default function StoryRing({ story, active = true }) {
  return (
    <div className="flex w-[84px] shrink-0 flex-col items-center gap-2">
      <div
        className={clsx(
          'rounded-full p-[3px]',
          active ? 'bg-gradient-to-br from-brand-500 via-accent-500 to-brand-100' : 'bg-ink-100'
        )}
      >
        <img src={story.user.avatarUrl} alt={story.user.username} className="h-16 w-16 rounded-full border-2 border-white object-cover" />
      </div>
      <span className="w-full truncate text-center text-sm font-medium text-ink-700">{story.user.username}</span>
    </div>
  );
}
