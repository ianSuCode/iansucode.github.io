import type { Status } from './festival';

const STYLES: Record<Status, { text: string; cls: string }> = {
  ongoing: { text: '進行中', cls: 'bg-emerald-100 text-emerald-800' },
  upcoming: { text: '即將舉辦', cls: 'bg-sky-100 text-sky-800' },
  ended: { text: '已結束', cls: 'bg-stone-200 text-stone-600' },
};

export function StatusBadge({ status }: { status: Status }) {
  const s = STYLES[status];
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${s.cls}`}>{s.text}</span>;
}
