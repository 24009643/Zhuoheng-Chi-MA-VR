import { describe, expect, it } from 'vitest';
import { venues } from '../data/mockData';
import { defaultFilters, filterVenues } from './filter';

describe('filterVenues smoke tests', () => {
  it('免费筛选只返回免费场馆', () => {
    const result = filterVenues(venues, { ...defaultFilters, price: '免费' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.price === '免费')).toBe(true);
  });

  it('篮球筛选只返回篮球场馆', () => {
    const result = filterVenues(venues, { ...defaultFilters, sport: '篮球' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.sport === '篮球')).toBe(true);
  });

  it('小汽车停车筛选只返回支持小汽车停车的场馆', () => {
    const result = filterVenues(venues, { ...defaultFilters, parking: '小汽车' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.carParking)).toBe(true);
  });

  it('周末新鲜体验返回带新鲜体验标签场馆', () => {
    const result = filterVenues(venues, { ...defaultFilters, scene: '周末新鲜体验' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.tags.includes('新鲜体验'))).toBe(true);
  });

  it('低压力放松返回新手友好、跑步或户外场地', () => {
    const result = filterVenues(venues, { ...defaultFilters, scene: '低压力放松' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((v) => v.newbieFriendly || v.sport === '跑步' || !v.indoor)).toBe(true);
  });
});
