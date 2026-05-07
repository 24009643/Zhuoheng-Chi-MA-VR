#!/usr/bin/env node

const venues = [
  { id: '1', sport: '篮球', price: '收费', carParking: true, scooterParking: true, nightOpen: true, indoor: true, newbieFriendly: false, tags: ['主流', '下班后运动'] },
  { id: '2', sport: '跑步', price: '免费', carParking: false, scooterParking: true, nightOpen: true, indoor: false, newbieFriendly: true, tags: ['低压力放松', '轻运动'] },
  { id: '3', sport: '网球', price: '收费', carParking: true, scooterParking: true, nightOpen: true, indoor: false, newbieFriendly: false, tags: ['主流', '专业'] },
  { id: '4', sport: '篮球', price: '免费', carParking: true, scooterParking: true, nightOpen: false, indoor: false, newbieFriendly: true, tags: ['免费场地', '主流'] },
  { id: '5', sport: '滑板', price: '免费', carParking: false, scooterParking: true, nightOpen: false, indoor: false, newbieFriendly: false, tags: ['新鲜体验', '小众', '周末新鲜体验'] },
  { id: '6', sport: '攀岩', price: '收费', carParking: true, scooterParking: true, nightOpen: true, indoor: true, newbieFriendly: true, tags: ['新鲜体验', '周末新鲜体验'] }
];

const defaultFilters = { sport: '全部', price: '全部', scene: '全部', parking: '全部' };

function filterVenues(data, filters) {
  return data.filter((v) => {
    if (filters.sport !== '全部' && v.sport !== filters.sport) return false;
    if (filters.price !== '全部' && v.price !== filters.price) return false;
    if (filters.parking === '小汽车' && !v.carParking) return false;
    if (filters.parking === '电动车' && !v.scooterParking) return false;
    if (filters.scene === '今晚可去' && !v.nightOpen) return false;
    if (filters.scene === '下班后运动' && !(v.nightOpen && v.indoor)) return false;
    if (filters.scene === '周末新鲜体验' && !v.tags.includes('新鲜体验')) return false;
    if (filters.scene === '低压力放松' && !(v.newbieFriendly || v.sport === '跑步' || !v.indoor)) return false;
    return true;
  });
}

function check(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
  } catch (error) {
    console.error(`❌ ${name}`);
    console.error(error.message);
    process.exitCode = 1;
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

check('免费筛选只返回免费场馆', () => {
  const result = filterVenues(venues, { ...defaultFilters, price: '免费' });
  assert(result.length > 0, '结果为空');
  assert(result.every((v) => v.price === '免费'), '存在非免费场馆');
});

check('篮球筛选只返回篮球场馆', () => {
  const result = filterVenues(venues, { ...defaultFilters, sport: '篮球' });
  assert(result.length > 0, '结果为空');
  assert(result.every((v) => v.sport === '篮球'), '存在非篮球场馆');
});

check('小汽车停车筛选只返回支持小汽车停车的场馆', () => {
  const result = filterVenues(venues, { ...defaultFilters, parking: '小汽车' });
  assert(result.length > 0, '结果为空');
  assert(result.every((v) => v.carParking), '存在不支持小汽车停车场馆');
});

check('周末新鲜体验返回带“新鲜体验”标签的场馆', () => {
  const result = filterVenues(venues, { ...defaultFilters, scene: '周末新鲜体验' });
  assert(result.length > 0, '结果为空');
  assert(result.every((v) => v.tags.includes('新鲜体验')), '存在非新鲜体验场馆');
});

check('低压力放松返回新手友好、跑步或户外场地', () => {
  const result = filterVenues(venues, { ...defaultFilters, scene: '低压力放松' });
  assert(result.length > 0, '结果为空');
  assert(result.every((v) => v.newbieFriendly || v.sport === '跑步' || !v.indoor), '存在不符合条件场馆');
});

if (process.exitCode !== 1) {
  console.log('\n🎉 smoke tests passed');
}
