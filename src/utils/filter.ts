import type { Filters, Venue } from '../types';

export const defaultFilters: Filters = { sport: '全部', price: '全部', scene: '全部', parking: '全部' };

export function filterVenues(venues: Venue[], filters: Filters): Venue[] {
  return venues.filter((v) => {
    if (filters.sport !== '全部' && v.sport !== filters.sport) return false;
    if (filters.price !== '全部' && v.price !== filters.price) return false;
    if (filters.parking === '小汽车' && !v.carParking) return false;
    if (filters.parking === '电动车' && !v.scooterParking) return false;
    if (filters.scene === '今晚可去' && !v.nightOpen) return false;
    if (filters.scene === '下班后运动' && !(v.nightOpen && (v.indoor || v.distanceKm <= 6))) return false;
    if (filters.scene === '周末新鲜体验' && !v.tags.includes('新鲜体验')) return false;
    if (filters.scene === '低压力放松' && !(v.newbieFriendly || v.sport === '跑步' || !v.indoor)) return false;
    return true;
  });
}
