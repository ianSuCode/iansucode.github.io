import { useDeferredValue, useMemo, useState } from 'react';
import { COUNTY_ORDER, type Filters, applyFilters, statusOf } from './festival';
import { FestivalCard } from './FestivalCard';
import { FestivalDialog } from './FestivalDialog';
import { useFavorites } from './useFavorites';
import { useFestivals } from './useFestivals';

const INITIAL: Filters = { query: '', county: '', tag: '', when: 'current', favoritesOnly: false };

export default function App() {
  const { state, retry } = useFestivals();
  const { favorites, toggle } = useFavorites();
  const [filters, setFilters] = useState<Filters>(INITIAL);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const deferredFilters = useDeferredValue(filters);
  const today = useMemo(() => new Date(), []);

  const festivals = state.kind === 'ready' ? state.festivals : [];

  const counties = useMemo(() => {
    const present = new Set(festivals.map((f) => f.county).filter(Boolean));
    const known = COUNTY_ORDER.filter((c) => present.has(c));
    const others = [...present].filter((c) => !COUNTY_ORDER.includes(c)).sort();
    return [...known, ...others];
  }, [festivals]);

  const tags = useMemo(() => {
    const count = new Map<string, number>();
    festivals.forEach((f) => f.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
  }, [festivals]);

  const visible = useMemo(
    () => applyFilters(festivals, deferredFilters, favorites, today),
    [festivals, deferredFilters, favorites, today],
  );

  const selected = festivals.find((f) => f.id === selectedId) ?? null;
  const update = (patch: Partial<Filters>) => setFilters((prev) => ({ ...prev, ...patch }));
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(INITIAL);

  return (
    <div className="min-h-dvh">
      <header className="bg-gradient-to-br from-rose-700 via-rose-600 to-amber-500 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6">
          <a href="../" className="text-sm text-white/80 hover:text-white">← Ian Su</a>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">臺灣節慶活動</h1>
          <p className="mt-2 text-white/90">找找最近有什麼節慶，喜歡的按愛心收藏，資料存在你的瀏覽器裡。</p>
        </div>
      </header>

      <main className="mx-auto -mt-6 max-w-6xl px-4 pb-16 sm:px-6">
        <section aria-label="搜尋與篩選" className="sticky top-2 z-20 rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-stone-200 backdrop-blur sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">搜尋活動</span>
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" aria-hidden="true">🔍</span>
              <input
                type="search"
                value={filters.query}
                onChange={(e) => update({ query: e.target.value })}
                placeholder="搜尋活動名稱、地點或內容，例如：燈會、台南"
                className="w-full rounded-xl border border-stone-300 bg-white py-2.5 pl-10 pr-3 outline-none transition focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
              />
            </label>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              <select
                aria-label="縣市"
                value={filters.county}
                onChange={(e) => update({ county: e.target.value })}
                className="rounded-xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
              >
                <option value="">全部縣市</option>
                {counties.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select
                aria-label="時間"
                value={filters.when}
                onChange={(e) => update({ when: e.target.value as Filters['when'] })}
                className="rounded-xl border border-stone-300 bg-white px-3 py-2.5 outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-200"
              >
                <option value="current">進行中與即將舉辦</option>
                <option value="all">全部（含已結束）</option>
              </select>
              <button
                type="button"
                aria-pressed={filters.favoritesOnly}
                onClick={() => update({ favoritesOnly: !filters.favoritesOnly })}
                className={`col-span-2 rounded-xl px-4 py-2.5 text-sm font-semibold ring-1 transition sm:col-span-1 ${
                  filters.favoritesOnly ? 'bg-rose-700 text-white ring-rose-700' : 'bg-white text-stone-700 ring-stone-300 hover:bg-stone-50'
                }`}
              >
                ♥ 我的收藏（{favorites.size}）
              </button>
            </div>
          </div>
          {tags.length > 0 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="活動類型">
              {['', ...tags].map((t) => (
                <button
                  key={t || 'all'}
                  type="button"
                  aria-pressed={filters.tag === t}
                  onClick={() => update({ tag: t })}
                  className={`shrink-0 rounded-full px-3 py-1 text-sm transition ${
                    filters.tag === t ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {t || '全部類型'}
                </button>
              ))}
            </div>
          )}
        </section>

        {state.kind === 'loading' && (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="載入中">
            {Array.from({ length: 6 }, (_, i) => (
              <li key={i} className="h-80 animate-pulse rounded-2xl bg-stone-200/70" />
            ))}
          </ul>
        )}

        {state.kind === 'error' && (
          <div role="alert" className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-stone-200">
            <p className="text-lg font-semibold">活動資料暫時讀不到</p>
            <p className="mt-1 text-sm text-stone-500">資料來源沒有回應（{state.message}），可以稍後再試。</p>
            <button type="button" onClick={retry} className="mt-4 rounded-lg bg-rose-700 px-4 py-2 font-semibold text-white hover:bg-rose-800">
              重新載入
            </button>
          </div>
        )}

        {state.kind === 'ready' && (
          <>
            <div className="mt-6 flex items-center justify-between text-sm text-stone-600" aria-live="polite">
              <span>共 {visible.length} 個活動</span>
              {isFiltered && (
                <button type="button" onClick={() => setFilters(INITIAL)} className="text-rose-700 hover:underline">
                  清除篩選
                </button>
              )}
            </div>
            {visible.length > 0 ? (
              <ul className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((f) => (
                  <FestivalCard
                    key={f.id}
                    festival={f}
                    status={statusOf(f, today)}
                    favorite={favorites.has(f.id)}
                    onToggleFavorite={() => toggle(f.id)}
                    onOpen={() => setSelectedId(f.id)}
                  />
                ))}
              </ul>
            ) : (
              <p className="mt-10 text-center text-stone-500">
                {filters.favoritesOnly && favorites.size === 0 ? '還沒有收藏的活動，按卡片上的愛心就能收藏。' : '找不到符合的活動，換個關鍵字或縣市試試。'}
              </p>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-stone-200 py-6 text-center text-xs text-stone-500">
        資料來源：
        <a href="https://cloud.culture.tw/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
          文化部文化資料開放服務網
        </a>
        ・React 19、TypeScript、Tailwind CSS
      </footer>

      <FestivalDialog
        festival={selected}
        status={selected ? statusOf(selected, today) : null}
        favorite={selected ? favorites.has(selected.id) : false}
        onToggleFavorite={() => selected && toggle(selected.id)}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
