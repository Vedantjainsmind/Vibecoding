'use client';

import { useEffect, useState } from 'react';
import OverviewPanel from '../../components/OverviewPanel';
import KpiPanel from '../../components/KpiPanel';
import ActionsPanel from '../../components/ActionsPanel';
import SourcesPanel from '../../components/SourcesPanel';

export default function InsightsPage() {
  const [view, setView] = useState('overview');
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/analyze').then(r => r.json()).then(setData);
  }, []);

  if (!data) return <main className="max-w-6xl mx-auto p-6">Loading insights…</main>;

  return (
    <main className="max-w-6xl mx-auto p-6">
      <header className="flex items-center justify-between gap-3 mb-6">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Insights</h2>
        <nav className="flex gap-2 text-sm">
          {['overview','kpis','actions','sources'].map(tab => (
            <button
              key={tab}
              onClick={() => setView(tab)}
              className={`px-3 py-1 rounded-full border ${view===tab ? 'bg-white text-black' : 'border-zinc-600 hover:bg-zinc-800'}`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </nav>
      </header>

      {view === 'overview' && <OverviewPanel data={data} />}
      {view === 'kpis' && <KpiPanel kpis={data.kpis || []} />}
      {view === 'actions' && <ActionsPanel actions={data.actions || []} />}
      {view === 'sources' && <SourcesPanel sources={data.sources || []} fileName={data.fileName} />}

      <div className="mt-8 flex gap-3">
        <button onClick={()=>window.print()} className="px-4 py-2 rounded-2xl bg-white text-black font-medium shadow hover:shadow-lg">Export to PDF (Print)</button>
      </div>
    </main>
  );
}
