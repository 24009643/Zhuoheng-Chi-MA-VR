import type { Venue } from '../types';

export const venues: Venue[] = [
  { id: '1', name: '滨江江南体育中心', district: '滨江', sport: '篮球', distanceKm: 4.3, recommendation: '室内标准场，适合下班约局。', status: '营业中', price: '收费', traffic: '地铁6号线+步行8分钟', carParking: true, scooterParking: true, nightOpen: true, indoor: true, tags: ['主流', '下班后运动'], map: { x: 22, y: 42 } },
  { id: '2', name: '钱江世纪公园运动区', district: '钱江世纪城', sport: '跑步', distanceKm: 6.8, recommendation: '江边跑道开阔，夜跑氛围轻松。', status: '营业中', price: '免费', traffic: '地铁2号线+步行10分钟', carParking: false, scooterParking: true, nightOpen: true, indoor: false, newbieFriendly: true, tags: ['低压力放松', '轻运动'], map: { x: 60, y: 28 } },
  { id: '3', name: '黄龙体育中心网球场', district: '西湖', sport: '网球', distanceKm: 5.1, recommendation: '灯光与场地专业，适合进阶训练。', status: '营业中', price: '收费', traffic: '地铁3号线直达', carParking: true, scooterParking: true, nightOpen: true, indoor: false, tags: ['主流', '专业'], map: { x: 38, y: 22 } },
  { id: '4', name: '城北体育公园篮球场', district: '拱墅', sport: '篮球', distanceKm: 8.2, recommendation: '免费露天场，周末组队友好。', status: '营业中', price: '免费', traffic: '公交直达公园南门', carParking: true, scooterParking: true, nightOpen: false, indoor: false, newbieFriendly: true, tags: ['免费场地', '主流'], map: { x: 76, y: 34 } },
  { id: '5', name: '运河滑板公园', district: '拱墅', sport: '滑板', distanceKm: 7.1, recommendation: '年轻人聚集地，刷街与练招都合适。', status: '营业中', price: '免费', traffic: '地铁5号线+步行6分钟', carParking: false, scooterParking: true, nightOpen: false, indoor: false, tags: ['新鲜体验', '小众', '周末新鲜体验'], map: { x: 82, y: 58 } },
  { id: '6', name: '西溪印象城攀岩馆', district: '西湖', sport: '攀岩', distanceKm: 9.4, recommendation: '室内抱石线丰富，适合新手体验。', status: '营业中', price: '收费', traffic: '商场停车场+地铁接驳', carParking: true, scooterParking: true, nightOpen: true, indoor: true, newbieFriendly: true, tags: ['新鲜体验', '周末新鲜体验'], map: { x: 18, y: 66 } }
];
