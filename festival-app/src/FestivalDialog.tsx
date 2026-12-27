import { useEffect, useRef, useState } from 'react';
import { type Festival, type Status, formatRange } from './festival';
import { HeartButton } from './HeartButton';
import { StatusBadge } from './StatusBadge';

interface Props {
  festival: Festival | null;
  status: Status | null;
  favorite: boolean;
  onToggleFavorite: () => void;
  onClose: () => void;
}

export function FestivalDialog({ festival: f, status, favorite, onToggleFavorite, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (f && !dialog.open) {
      setImageFailed(false);
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (!f && dialog.open) {
      dialog.close();
    }
  }, [f]);

  const mapUrl = f
    ? f.coords
      ? `https://www.google.com/maps/search/?api=1&query=${f.coords.lat},${f.coords.lng}`
      : f.address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(f.address)}`
        : ''
    : '';

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // click on the backdrop
      }}
      aria-labelledby="festival-title"
      className="m-auto max-h-[90dvh] w-[min(46rem,calc(100%-1.5rem))] overflow-y-auto rounded-2xl bg-white p-0 text-stone-800 shadow-2xl"
    >
      {f && (
        <article>
          {f.image && !imageFailed && (
            <img src={f.image} alt="" onError={() => setImageFailed(true)} className="max-h-80 w-full bg-stone-100 object-contain" />
          )}
          <div className="space-y-4 p-5 sm:p-7">
            <header className="flex items-start gap-3">
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {status && <StatusBadge status={status} />}
                  {f.level && <span className="text-xs text-stone-500">{f.level}</span>}
                </div>
                <h2 id="festival-title" className="text-xl font-bold leading-snug text-stone-900 sm:text-2xl">{f.name}</h2>
              </div>
              <HeartButton active={favorite} label={f.name} onToggle={onToggleFavorite} />
            </header>

            <dl className="grid gap-2 rounded-xl bg-stone-50 p-4 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-4">
              <dt className="font-medium text-stone-500">日期</dt>
              <dd>
                {formatRange(f.start, f.end)}
                {f.note && <span className="block text-stone-500">{f.note}</span>}
              </dd>
              <dt className="font-medium text-stone-500">地點</dt>
              <dd>
                {f.address || '未定'}
                {mapUrl && (
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="ml-2 whitespace-nowrap text-rose-700 underline-offset-2 hover:underline">
                    開啟地圖 ↗
                  </a>
                )}
              </dd>
              {f.org && (
                <>
                  <dt className="font-medium text-stone-500">主辦</dt>
                  <dd>{f.org}</dd>
                </>
              )}
              {f.tel && (
                <>
                  <dt className="font-medium text-stone-500">電話</dt>
                  <dd>
                    <a href={`tel:${f.tel.replace(/[^\d+#]/g, '')}`} className="text-rose-700 underline-offset-2 hover:underline">{f.tel}</a>
                  </dd>
                </>
              )}
            </dl>

            {f.description && <p className="whitespace-pre-line leading-relaxed text-stone-700">{f.description}</p>}

            {f.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {f.tags.map((t) => (
                  <span key={t} className="rounded-md bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-800">{t}</span>
                ))}
              </div>
            )}

            <footer className="flex flex-wrap justify-end gap-3 border-t border-stone-200 pt-4">
              {f.website && (
                <a href={f.website} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-800">
                  活動官網 ↗
                </a>
              )}
              <button type="button" onClick={onClose} autoFocus className="rounded-lg px-4 py-2 text-sm font-semibold text-stone-700 ring-1 ring-stone-300 hover:bg-stone-100">
                關閉
              </button>
            </footer>
          </div>
        </article>
      )}
    </dialog>
  );
}
