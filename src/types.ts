export type SportType =
  | '篮球'
  | '网球'
  | '羽毛球'
  | '足球'
  | '乒乓球'
  | '跑步'
  | '骑行'
  | '城市 walk'
  | '攀岩'
  | '飞盘'
  | '滑板'
  | '桨板'
  | '健身'
  | '游泳'
  | '台球'
  | '保龄球';

export type PriceFilter = '全部' | '免费' | '收费';
export type SceneFilter = '全部' | '今晚可去' | '下班后运动' | '低压力放松' | '周末新鲜体验';
export type ParkingFilter = '全部' | '小汽车' | '电动车';

export interface Venue {
  id: string;
  name: string;
  district: string;
  sport: SportType;
  distanceKm: number;
  recommendation: string;
  status: '营业中' | '即将关闭';
  price: '免费' | '收费';
  traffic: string;
  carParking: boolean;
  scooterParking: boolean;
  nightOpen: boolean;
  indoor: boolean;
  tags: string[];
  newbieFriendly?: boolean;
  map: { x: number; y: number };
}

export interface Filters {
  sport: SportType | '全部';
  price: PriceFilter;
  scene: SceneFilter;
  parking: ParkingFilter;
}
