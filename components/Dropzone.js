'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dropzone({ onUpload }) {
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const onDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const f = e.dataTransfer?.files?.[0];
    if (f) { handleFile(f); }
  };

  const handleFile = (file) => {
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file.');
      return;
    }
    setAccepted(true);
    setTimeout(()=>setAccepted(false), 1200);
    onUpload(file);
  };

  return (
    <motion.div
      className={`relative rounded-[28px] border-2 border-dashed p-14 text-center ${drag ? 'border-white/80 bg-white/5' : 'border-zinc-700 hover:border-zinc-500'}`}
      onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
      whileHover={{ scale: 1.005 }}
    >
      <AnimatePresence>
        {drag && (
          <motion.div
            key="sheen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.25 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 rounded-[26px] bg-[radial-gradient(1200px_600px_at_30%_-20%,rgba(255,255,255,0.15),transparent)]"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {accepted && (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: .95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 grid place-items-center"
          >
            <div className="px-4 py-2 rounded-full bg-emerald-500 text-black font-semibold shadow">File accepted ✓</div>
          </motion.div>
        )}
      </AnimatePresence>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={(e)=>{ const f=e.target.files?.[0]; if (f) handleFile(f); }}
      />

      <div className="relative z-10">
        <p className="text-2xl md:text-3xl font-semibold">Drag & drop your company report here</p>
        <p className="mt-2 text-lg text-zinc-300">or</p>
        <button
          onClick={()=>inputRef.current?.click()}
          className="mt-4 px-6 py-3 rounded-2xl bg-white text-black font-medium shadow hover:shadow-lg transition"
        >Browse Files</button>
        <p className="mt-3 text-sm text-zinc-500">Supported: PDF • Max 50MB</p>
      </div>
    </motion.div>
  );
}
