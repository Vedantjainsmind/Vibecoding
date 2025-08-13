'use client';

export default function OverviewPanel({ data }){
  const risks = data.risks || [];
  const opps = data.opportunities || [];
  return (
    <div className="grid grid-cols-1 gap-8">
      <div className="rounded-3xl border border-zinc-800 p-6 bg-gradient-to-br from-white/5 to-transparent">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold">Executive Summary</h3>
          <span className="text-xs text-zinc-400">Source: {data.fileName || 'Report.pdf'}</span>
        </div>
        <p className="mt-4 text-zinc-200 leading-relaxed">{data.overview}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <HeatBlock title="Opportunities" items={opps.map(o=>({label:o.label, level:o.potential}))} kind="opportunity" />
        <HeatBlock title="Risks" items={risks.map(r=>({label:r.label, level:r.level}))} kind="risk" />
      </div>
    </div>
  );
}

const HEAT_STYLE = {
  risk: {
    Low: "bg-red-500/30 border-red-500/60",
    Medium: "bg-red-500/50 border-red-500/80",
    High: "bg-red-500/70 border-red-500",
  },
  opportunity: {
    Low: "bg-emerald-500/30 border-emerald-500/60",
    Medium: "bg-emerald-500/50 border-emerald-500/80",
    High: "bg-emerald-500/70 border-emerald-500",
  },
};

function HeatBlock({ title, items, kind }) {
  const style = HEAT_STYLE[kind] || HEAT_STYLE.opportunity;
  return (
    <div className="rounded-3xl border border-zinc-800 p-6">
      <h4 className="text-xl font-semibold mb-4">{title}</h4>
      <div className="grid gap-3">
        {items.map((it, i) => (
          <div key={i} className={`rounded-2xl px-4 py-3 border ${style[it.level] || style.Medium}`}>
            <div className="flex items-center justify-between">
              <span className="font-medium">{it.label}</span>
              <span className="text-xs uppercase tracking-wider opacity-80">{it.level}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
