import { useMemo, useState } from 'react';
import { venues } from './data/mockData';
import type { Filters, SceneFilter, SportType } from './types';
import { defaultFilters, filterVenues } from './utils/filter';

const quick = ['篮球','网球','羽毛球','攀岩','滑板','飞盘'] as const;
const scenes: SceneFilter[] = ['今晚可去','免费场地' as any,'下班后运动','有停车位' as any,'低压力放松','周末新鲜体验'];

export default function App() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [selectedId, setSelectedId] = useState(venues[0].id);
  const result = useMemo(() => filterVenues(venues, filters), [filters]);
  const selected = result.find(v=>v.id===selectedId) ?? result[0];

  const updateScene = (s: string) => {
    if (s === '免费场地') setFilters(f=>({...f, price:'免费'}));
    else if (s === '有停车位') setFilters(f=>({...f, parking:'小汽车'}));
    else setFilters(f=>({...f, scene:s as SceneFilter}));
  };

  return <main className='max-w-7xl mx-auto p-4 md:p-8 space-y-8'>
    <section className='rounded-3xl bg-zinc-900/60 border border-zinc-800 p-8 md:p-12'>
      <h1 className='text-4xl md:text-6xl font-semibold'>今天去哪运动？</h1>
      <p className='text-zinc-400 mt-3'>用最低思考成本，从“想动一下”到“准备出发”。</p>
      <input className='mt-6 w-full bg-zinc-800 rounded-xl p-3' placeholder='搜索运动或场馆' />
      <div className='mt-6 flex flex-wrap gap-2'>{quick.map(s=><button key={s} onClick={()=>setFilters(f=>({...f,sport:s as SportType}))} className='px-3 py-2 rounded-full bg-zinc-800 hover:bg-zinc-700'>{s}</button>)}<button onClick={()=>setFilters(f=>({...f,scene:'低压力放松'}))} className='px-3 py-2 rounded-full bg-zinc-800'>想放松一下</button></div>
    </section>
    <section>
      <h2 className='text-2xl font-medium'>推荐机制：不按目录找，按状态响应</h2>
      <p className='text-zinc-400'>用户状态 → 转成筛选条件 → 直接给结果</p>
      <div className='grid md:grid-cols-3 gap-3 mt-4'>{scenes.map((s)=><button key={s} onClick={()=>updateScene(s)} className='text-left rounded-2xl border border-zinc-800 p-4 bg-zinc-900/50'><h3>{s}</h3><p className='text-sm text-zinc-400 mt-2'>快速响应你的当前状态。</p></button>)}</div>
    </section>
    <section>
      <h2 className='text-2xl font-medium mb-3'>运动类型</h2>
      <div className='grid md:grid-cols-4 gap-3 text-sm'>
        {[
          ['球类运动',['篮球','网球','羽毛球','足球','乒乓球']],
          ['轻运动',['跑步','骑行','城市 walk']],
          ['新鲜体验',['攀岩','飞盘','滑板','桨板']],
          ['室内运动',['健身','游泳','台球','保龄球']]
        ].map(([g,items])=><div key={String(g)} className='bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4'><p className='mb-2 text-zinc-300'>{String(g)}</p><div className='flex flex-wrap gap-2'>{(items as string[]).map(i=><button key={i} onClick={()=>setFilters(f=>({...f,sport:i as SportType}))} className='px-2 py-1 bg-zinc-800 rounded-md'>{i}</button>)}</div></div>)}
      </div>
    </section>
    <section className='grid lg:grid-cols-3 gap-4'>
      <div className='lg:col-span-2 space-y-4'>
        <div className='flex flex-wrap gap-2'>
          <select className='bg-zinc-800 p-2 rounded-lg' onChange={e=>setFilters(f=>({...f,sport:e.target.value as any}))}><option>全部</option>{quick.map(s=><option key={s}>{s}</option>)}<option>跑步</option><option>滑板</option></select>
          <select className='bg-zinc-800 p-2 rounded-lg' onChange={e=>setFilters(f=>({...f,price:e.target.value as any}))}><option>全部</option><option>免费</option><option>收费</option></select>
          <select className='bg-zinc-800 p-2 rounded-lg' onChange={e=>setFilters(f=>({...f,scene:e.target.value as any}))}><option>全部</option><option>今晚可去</option><option>下班后运动</option><option>低压力放松</option><option>周末新鲜体验</option></select>
          <select className='bg-zinc-800 p-2 rounded-lg' onChange={e=>setFilters(f=>({...f,parking:e.target.value as any}))}><option>全部</option><option>小汽车</option><option>电动车</option></select>
        </div>
        <div className='h-72 bg-zinc-900 border border-zinc-800 rounded-2xl relative overflow-hidden'>
          {result.map(v=><button key={v.id} onClick={()=>setSelectedId(v.id)} style={{left:`${v.map.x}%`,top:`${v.map.y}%`}} className={`absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full ${selected?.id===v.id?'bg-emerald-400':'bg-zinc-300'}`}></button>)}
        </div>
        <div className='grid md:grid-cols-2 gap-3'>
          {result.map(v=><button key={v.id} onClick={()=>setSelectedId(v.id)} className={`text-left p-4 rounded-2xl border ${selected?.id===v.id?'border-emerald-400 bg-emerald-400/10':'border-zinc-800 bg-zinc-900/50'}`}><p>{v.name}</p><p className='text-sm text-zinc-400'>{v.sport} · {v.price} · {v.district}</p></button>)}
          {!result.length && <p className='text-zinc-400'>当前筛选没有结果，可以减少筛选条件</p>}
        </div>
      </div>
      <aside className='bg-zinc-900/70 border border-zinc-800 rounded-2xl p-4'>
        {selected ? <div className='space-y-2 text-sm'><h3 className='text-xl'>{selected.name}</h3><p>{selected.recommendation}</p><p>区域：{selected.district}</p><p>运动类型：{selected.sport}</p><p>距离：{selected.distanceKm} km</p><p>开放状态：{selected.status}</p><p>收费：{selected.price}</p><p>交通：{selected.traffic}</p><p>小汽车停车：{selected.carParking?'支持':'不支持'}</p><p>电动车停车：{selected.scooterParking?'支持':'不支持'}</p><p>夜间开放：{selected.nightOpen?'是':'否'}</p><div className='flex gap-2 pt-2'><button className='px-3 py-2 bg-emerald-500 text-black rounded-lg'>打开导航</button><button className='px-3 py-2 bg-zinc-800 rounded-lg'>收藏</button><button className='px-3 py-2 bg-zinc-800 rounded-lg'>分享</button></div></div> : <p>暂无场馆</p>}
      </aside>
    </section>
  </main>;
}
