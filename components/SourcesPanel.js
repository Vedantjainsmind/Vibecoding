'use client';

export default function SourcesPanel({ sources, fileName }){
  return (
    <div className="rounded-3xl border border-zinc-800 p-6">
      <h4 className="text-xl font-semibold">Sources & Traceability</h4>
      <p className="text-sm text-zinc-400 mt-2">Primary document: <span className="text-zinc-200">{fileName || 'Report.pdf'}</span></p>
      <ul className="list-disc list-inside text-sm mt-3 text-zinc-300">
        {(sources || []).map((s, i)=> (<li key={i}>{s}</li>))}
      </ul>
    </div>
  );
}
