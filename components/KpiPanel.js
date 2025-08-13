'use client';

import { useMemo, useState } from 'react';

function KpiCard({ kpi }){
  return (
    <div className="rounded-3xl border border-zinc-800 p-5 bg-neutral-900/50">
      <div className="flex items-baseline justify-between">
        <p className="text-sm text-zinc-400">{kpi.name}</p>
        <span className="text-xs text-zinc-500">YoY {kpi.yoy}</span>
      </div>
      <div className="mt-1 text-2xl font-semibold">{kpi.value}</div>
      <div className="mt-2 text-xs text-zinc-500">Sparkline omitted (mock build)</div>
    </div>
  );
}

export default function KpiPanel({ kpis }){
  const [range, setRange] = useState('All');
  const visible = useMemo(()=>kpis, [kpis]);
  return (
    <div className="grid grid-cols-1 gap-6">
      <div className="flex items-center justify-between">
        <div className="text-sm text-zinc-400">Select range</div>
        <div className="flex gap-2 text-sm">
          {['4Q','6Q','All'].map(r=> (
            <button key={r} onClick={()=>setRange(r)} className={`px-3 py-1 rounded-full border ${range===r? 'bg-white text-black' : 'border-zinc-600 hover:bg-zinc-800'}`}>{r}</button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {visible.map((k)=> <KpiCard key={k.name} kpi={k} />)}
      </div>
    </div>
  );
}
