'use client';

import { useMemo, useState } from 'react';

function Pill({ children }) {
  return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-white text-black font-medium">{children}</span>;
}

function ActionCard({ insight }){
  const badgeColor = {
    Finance: "bg-blue-500",
    Operations: "bg-amber-500",
    Marketing: "bg-fuchsia-500",
    Strategy: "bg-emerald-500",
  }[insight.function] || "bg-zinc-500";
  return (
    <div className="rounded-3xl border border-zinc-800 p-5 bg-neutral-900/40 hover:bg-neutral-900/70 transition-colors">
      <div className="flex items-center gap-2 mb-2">
        <span className={`h-2.5 w-2.5 rounded-full ${badgeColor}`} />
        <span className="text-xs uppercase tracking-wider text-zinc-400">{insight.function}</span>
      </div>
      <h4 className="text-lg font-semibold">{insight.title}</h4>
      <p className="text-sm text-zinc-300 mt-1">{insight.description}</p>
      <div className="flex gap-2 mt-3">
        <Pill>Effort: {insight.effort}</Pill>
        <Pill>Impact: {insight.impact}</Pill>
        <Pill>Timeline: {insight.timeline}</Pill>
        <Pill>Confidence: {(insight.confidence * 100).toFixed(0)}%</Pill>
      </div>
    </div>
  );
}

export default function ActionsPanel({ actions }){
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('Impact');
  const [effort, setEffort] = useState('All');
  const [impact, setImpact] = useState('All');

  const visible = useMemo(()=>{
    let list = actions || [];
    if (q) list = list.filter(a => (a.title+a.description).toLowerCase().includes(q.toLowerCase()));
    if (effort !== 'All') list = list.filter(a => a.effort === effort);
    if (impact !== 'All') list = list.filter(a => a.impact === impact);
    const order = { Low: 1, Medium: 2, High: 3 };
    if (sort === 'Impact') list = [...list].sort((a,b)=> order[b.impact]-order[a.impact]);
    if (sort === 'Effort') list = [...list].sort((a,b)=> order[a.effort]-order[b.effort]);
    if (sort === 'Confidence') list = [...list].sort((a,b)=> b.confidence-a.confidence);
    return list;
  }, [actions, q, sort, effort, impact]);

  return (
    <div className="grid grid-cols-1 gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search actions" className="px-3 py-2 rounded-xl bg-neutral-900 border border-zinc-700 text-sm" />
        <div className="flex items-center gap-2 text-sm">
          <span className="text-zinc-400">Effort</span>
          {['All','Low','Medium','High'].map(v => (
            <button key={v} onClick={()=>setEffort(v)} className={`px-3 py-1 rounded-full border ${effort===v? 'bg-white text-black' : 'border-zinc-600 hover:bg-zinc-800'}`}>{v}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-zinc-400">Impact</span>
          {['All','Low','Medium','High'].map(v => (
            <button key={v} onClick={()=>setImpact(v)} className={`px-3 py-1 rounded-full border ${impact===v? 'bg-white text-black' : 'border-zinc-600 hover:bg-zinc-800'}`}>{v}</button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-zinc-400">Sort</span>
          {['Impact','Effort','Confidence'].map(v => (
            <button key={v} onClick={()=>setSort(v)} className={`px-3 py-1 rounded-full border ${sort===v? 'bg-white text-black' : 'border-zinc-600 hover:bg-zinc-800'}`}>{v}</button>
          ))}
        </div>
        <button onClick={()=>{ setQ(''); setEffort('All'); setImpact('All'); setSort('Impact'); }} className="px-3 py-2 rounded-xl border border-zinc-700 text-sm hover:bg-zinc-800">Reset</button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {visible.map((a, idx) => (<ActionCard key={idx} insight={a} />))}
      </div>
    </div>
  );
}
