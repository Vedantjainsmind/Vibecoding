'use client';

import { useRouter } from 'next/navigation';
import Dropzone from '../components/Dropzone';

export default function HomePage() {
  const router = useRouter();

  const handleUpload = async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    await fetch('/api/analyze', { method: 'POST', body: fd });
    router.push('/insights');
  };

  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-semibold text-center mb-8 tracking-tight">
          Upload your report
        </h1>
        <Dropzone onUpload={handleUpload} />
        <p className="text-sm text-zinc-400 text-center mt-4">
          Drag a PDF, or click to browse. You’ll be taken to Insights after processing.
        </p>
      </div>
    </main>
  );
}
