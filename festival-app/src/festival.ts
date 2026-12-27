export const API_URL =
  'https://cloud.culture.tw/frontsite/trans/SearchShowAction.do?method=doFindFestivalTypeJ';
export const IMAGE_BASE = 'https://cloud.culture.tw';

/** Raw record from the Ministry of Culture open data API. */
export interface RawFestival {
  actId: number;
  actName: string;
  levelName?: string;
  grade1?: string;
  grade2?: string;
  grade3?: string;
  grade4?: string;
  grade5?: string;
  grade6?: string;
  description?: string;
  address?: string;
  tel?: string;
  org?: string;
  startTime?: string;
  endTime?: string;
  cycle?: string;
  website?: string;
  longitude?: string;
  latitude?: string;
  cityName?: string;
  imageUrl?: string;
}

export type Status = 'ongoing' | 'upcoming' | 'ended';

export interface Festival {
  id: number;
  name: string;
  level: string;
  tags: string[];
  description: string;
  address: string;
  county: string;
  tel: string;
  org: string;
  start: Date | null;
  end: Date | null;
  note: string;
  website: string;
  image: string;
  coords: { lat: number; lng: number } | null;
  searchText: string;
}

const MONTHS: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

/** Parses "Jan 1, 2026 12:00:00 AM" without relying on Date.parse (Safari differs). */
export function parseApiDate(value?: string): Date | null {
  if (!value) return null;
  const m = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})/.exec(value.trim());
  if (!m || MONTHS[m[1]] === undefined) return null;
  return new Date(Number(m[3]), MONTHS[m[1]], Number(m[2]));
}

const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  mdash: '—', ndash: '–', hellip: '…', middot: '·', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’',
};

/** Turns the API's HTML entities and stray carriage returns into plain text. */
export function cleanText(value?: string): string {
  if (!value) return '';
  return value
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
      if (code[0] === '#') {
        const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
        return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
      }
      return ENTITIES[code.toLowerCase()] ?? whole;
    })
    .replace(/\r/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Lets 台 and 臺 match each other, and ignores case and spaces. */
export function normalize(value: string): string {
  return value.toLowerCase().replace(/台/g, '臺').replace(/\s+/g, '');
}

/** The API's latitude/longitude fields are often swapped; pick by Taiwan's ranges. */
export function parseCoords(a?: string, b?: string): { lat: number; lng: number } | null {
  const x = Number(a);
  const y = Number(b);
  if (!Number.isFinite(x) || !Number.isFinite(y) || x === 0 || y === 0) return null;
  const isLat = (n: number) => n > 20 && n < 27;
  const isLng = (n: number) => n > 115 && n < 123;
  if (isLat(x) && isLng(y)) return { lat: x, lng: y };
  if (isLat(y) && isLng(x)) return { lat: y, lng: x };
  return null;
}

function safeUrl(value?: string): string {
  if (!value) return '';
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

export function toFestival(raw: RawFestival): Festival {
  const tags = [raw.grade1, raw.grade2, raw.grade3, raw.grade4, raw.grade5, raw.grade6]
    .map((t) => (t ?? '').trim())
    .filter(Boolean);
  const address = cleanText(raw.address);
  const county = (raw.cityName || address).trim().split(/\s+/)[0]?.replace(/台/g, '臺') ?? '';
  const name = cleanText(raw.actName);
  const description = cleanText(raw.description);
  const imagePath = (raw.imageUrl ?? '').trim();
  return {
    id: raw.actId,
    name,
    level: (raw.levelName ?? '').trim(),
    tags,
    description,
    address,
    county,
    tel: (raw.tel ?? '').trim(),
    org: cleanText(raw.org),
    start: parseApiDate(raw.startTime),
    end: parseApiDate(raw.endTime),
    note: cleanText(raw.cycle),
    website: safeUrl(raw.website),
    image: imagePath ? IMAGE_BASE + (imagePath.startsWith('/') ? '' : '/') + imagePath : '',
    coords: parseCoords(raw.latitude, raw.longitude),
    searchText: normalize([name, address, description, raw.levelName, ...tags].join(' ')),
  };
}

export function statusOf(f: Festival, today: Date): Status {
  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  if (f.end && f.end.getTime() < day) return 'ended';
  if (f.start && f.start.getTime() > day) return 'upcoming';
  return 'ongoing';
}

export function formatRange(start: Date | null, end: Date | null): string {
  const fmt = (d: Date, withYear: boolean) =>
    withYear ? `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}` : `${d.getMonth() + 1}/${d.getDate()}`;
  if (!start && !end) return '日期未定';
  if (start && !end) return `${fmt(start, true)} 起`;
  if (!start && end) return `至 ${fmt(end, true)}`;
  const s = start as Date;
  const e = end as Date;
  if (s.getTime() === e.getTime()) return fmt(s, true);
  return `${fmt(s, true)} – ${fmt(e, s.getFullYear() !== e.getFullYear())}`;
}

export interface Filters {
  query: string;
  county: string;
  tag: string;
  when: 'current' | 'all';
  favoritesOnly: boolean;
}

export function applyFilters(list: Festival[], filters: Filters, favorites: Set<number>, today: Date): Festival[] {
  // Every word must match, so "台南 燈" finds lantern festivals in Tainan.
  const terms = filters.query.split(/\s+/).map(normalize).filter(Boolean);
  return list
    .filter((f) => terms.every((t) => f.searchText.includes(t)))
    .filter((f) => !filters.county || f.county === filters.county)
    .filter((f) => !filters.tag || f.tags.includes(filters.tag) || f.level === filters.tag)
    .filter((f) => filters.when === 'all' || statusOf(f, today) !== 'ended')
    .filter((f) => !filters.favoritesOnly || favorites.has(f.id))
    .sort((a, b) => (a.start?.getTime() ?? Infinity) - (b.start?.getTime() ?? Infinity));
}

export const COUNTY_ORDER = [
  '基隆市', '臺北市', '新北市', '桃園市', '新竹市', '新竹縣', '苗栗縣', '臺中市', '彰化縣', '南投縣',
  '雲林縣', '嘉義市', '嘉義縣', '臺南市', '高雄市', '屏東縣', '宜蘭縣', '花蓮縣', '臺東縣',
  '澎湖縣', '金門縣', '連江縣',
];
