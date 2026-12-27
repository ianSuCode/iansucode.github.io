interface Props {
  active: boolean;
  label: string;
  onToggle: () => void;
  className?: string;
}

export function HeartButton({ active, label, onToggle, className = '' }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? `取消收藏 ${label}` : `收藏 ${label}`}
      title={active ? '取消收藏' : '收藏'}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={`grid size-10 place-items-center rounded-full bg-white/90 shadow-sm ring-1 ring-stone-200 backdrop-blur transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500 ${className}`}
    >
      <svg viewBox="0 0 24 24" className={`size-5 transition ${active ? 'fill-rose-600 stroke-rose-600' : 'fill-transparent stroke-stone-500'}`} strokeWidth={2} aria-hidden="true">
        <path strokeLinejoin="round" d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.4 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.4 0 5.8 3.4 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4z" />
      </svg>
    </button>
  );
}
