import { describe, expect, it } from 'vitest';
import { applyFilters, cleanText, formatRange, normalize, parseApiDate, parseCoords, statusOf, toFestival } from './festival';

describe('festival helpers', () => {
  it('parses the API date format', () => {
    expect(parseApiDate('Dec 18, 2026 12:00:00 AM')?.toDateString()).toBe(new Date(2026, 11, 18).toDateString());
    expect(parseApiDate('')).toBeNull();
    expect(parseApiDate('bad')).toBeNull();
  });

  it('decodes entities and carriage returns', () => {
    expect(cleanText('A\\u0026mdash;B'.replace('\\u0026', '&'))).toBe('A—B');
    expect(cleanText('x\r\ny')).toBe('x\ny');
    expect(cleanText('a <!--hidden--> b<br>c <b>d</b>')).toBe('a  b\nc d');
  });

  it('treats 台 and 臺 as the same', () => {
    expect(normalize('台南')).toBe(normalize('臺南'));
  });

  it('fixes swapped coordinates', () => {
    expect(parseCoords('121.5', '25.0')).toEqual({ lat: 25.0, lng: 121.5 });
    expect(parseCoords('25.0', '121.5')).toEqual({ lat: 25.0, lng: 121.5 });
    expect(parseCoords('', '1')).toBeNull();
  });

  it('formats ranges', () => {
    expect(formatRange(new Date(2026, 11, 18), new Date(2027, 0, 1))).toBe('2026/12/18 – 2027/1/1');
    expect(formatRange(new Date(2027, 1, 13), new Date(2027, 1, 13))).toBe('2027/2/13');
    expect(formatRange(new Date(2027, 2, 1), new Date(2027, 2, 5))).toBe('2027/3/1 – 3/5');
  });

  it('filters and sorts', () => {
    const today = new Date(2026, 11, 27);
    const list = [
      toFestival({ actId: 1, actName: '台南燈會', address: '臺南市 中西區', cityName: '臺南市 中西區', startTime: 'Feb 1, 2027 12:00:00 AM', endTime: 'Feb 9, 2027 12:00:00 AM', grade2: '藝術文化' }),
      toFestival({ actId: 2, actName: '舊活動', address: '臺北市 信義區', startTime: 'Jan 1, 2026 12:00:00 AM', endTime: 'Jan 2, 2026 12:00:00 AM' }),
      toFestival({ actId: 3, actName: '跨年', address: '臺北市 信義區', startTime: 'Dec 31, 2026 12:00:00 AM', endTime: 'Jan 1, 2027 12:00:00 AM' }),
    ];
    const base = { query: '', county: '', tag: '', when: 'current' as const, favoritesOnly: false };
    expect(applyFilters(list, base, new Set(), today).map((f) => f.id)).toEqual([3, 1]);
    expect(applyFilters(list, { ...base, query: '臺南' }, new Set(), today).map((f) => f.id)).toEqual([1]);
    expect(applyFilters(list, { ...base, query: '台南 燈' }, new Set(), today).map((f) => f.id)).toEqual([1]);
    expect(applyFilters(list, { ...base, query: '台南 跨年' }, new Set(), today).map((f) => f.id)).toEqual([]);
    expect(applyFilters(list, { ...base, county: '臺北市', when: 'all' }, new Set(), today).map((f) => f.id)).toEqual([2, 3]);
    expect(applyFilters(list, { ...base, tag: '藝術文化' }, new Set(), today).map((f) => f.id)).toEqual([1]);
    expect(applyFilters(list, { ...base, favoritesOnly: true }, new Set([3]), today).map((f) => f.id)).toEqual([3]);
    expect(statusOf(list[1], today)).toBe('ended');
    expect(statusOf(list[0], today)).toBe('upcoming');
  });
});
