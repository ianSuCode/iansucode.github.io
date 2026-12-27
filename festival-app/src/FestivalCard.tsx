import { useState } from 'react';
import { type Festival, type Status, formatRange } from './festival';
import { HeartButton } from './HeartButton';
import { StatusBadge } from './StatusBadge';

interface Props {
  festival: Festival;
  status: Status;
  favorite: boolean;
  onToggleFavorite: () => void;
  onOpen: () => void;
}

export function FestivalCard({ festival: f, status, favorite, onToggleFavorite, onOpen }: Props) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/10] bg-gradient-to-br from-amber-100 to-rose-100">
        {f.image && !imageFailed ? (
          <img
            src={f.image}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="size-full object-cover"
          />
        ) : (
          <div className="grid size-full place-items-center text-5xl" aria-hidden="true">🏮</div>
        )}
        <HeartButton active={favorite} label={f.name} onToggle={onToggleFavorite} className="absolute right-3 top-3 z-10" />
        <div className="absolute left-3 top-3">
          <StatusBadge status={status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-sm font-medium text-rose-700">{formatRange(f.start, f.end)}</p>
        <h2 className="line-clamp-2 text-base font-bold leading-snug text-stone-900">
          {/* The button covers the whole card, so the card opens from anywhere and stays keyboard-friendly. */}
          <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-has-[:focus-visible]:underline">
            {f.name}
          </button>
        </h2>
        <p className="line-clamp-1 text-sm text-stone-500">📍 {f.address || f.county || '地點未定'}</p>
        {f.tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {f.tags.map((t) => (
              <span key={t} className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-600">{t}</span>
            ))}
          </div>
        )}
      </div>
    </li>
  );
}
