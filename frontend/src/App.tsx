import { useState } from 'react';
import { Box, Braces, Server, ArrowUpRight, Play, Terminal } from 'lucide-react';

export function App() {
  const [status, setStatus] = useState<'idle'|'running'|'ok'|'error'>('idle');
  async function check() {
    setStatus('running');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch('/health', { signal: controller.signal, cache: 'no-store' });
      if (!response.ok || (await response.json()).status !== 'ok') throw new Error();
      setStatus('ok');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  }
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3 text-2xl font-bold"><Box className="text-teal-300" size={32}/>UniBox</div>
          <a className="flex items-center gap-2 text-sm text-slate-300 hover:text-teal-200" href="https://github.com/minagayid/unibox#quick-start">Setup guide <ArrowUpRight size={16}/></a>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-300">Development workspace</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Local services</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-400">Check the connection between your browser and the FastAPI server.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-7">
            <Server className="text-teal-300" size={30}/>
            <h2 className="mt-6 text-2xl font-semibold">Backend health</h2>
            <p className="my-4 font-mono text-sm text-slate-300">GET /health</p>
            <button disabled={status==='running'} onClick={check} className="flex items-center gap-2 rounded-lg bg-teal-300 px-5 py-3 font-semibold text-slate-950 hover:bg-teal-200"><Play size={16}/>Check connection</button>
            <p className="mt-5 text-sm text-slate-300" role="status">{({idle:'Ready to test',running:'Checking…',ok:'Connected · status ok',error:'Unavailable. Check the server on port 8000.'})[status]}</p>
          </section>
          <section className="rounded-2xl border border-slate-700 bg-slate-900 p-7">
            <Braces className="text-indigo-300" size={30}/>
            <h2 className="mt-6 text-2xl font-semibold">Expected response</h2>
            <pre className="my-5 rounded-xl bg-slate-950 p-5 text-teal-200">{JSON.stringify({status:'ok'}, null, 2)}</pre>
            <a className="text-sm text-indigo-200 underline" href="http://127.0.0.1:8000/docs">Open local API documentation</a>
          </section>
        </div>
        <section className="mt-8 flex items-start gap-4 text-slate-400">
          <Terminal className="shrink-0"/><div><h2 className="text-slate-200">Start the API from the repository root</h2>
          <code className="mt-2 block break-words text-sm">python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000</code></div>
        </section>
      </main>
    </div>
  );
}
