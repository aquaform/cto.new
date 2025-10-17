"use client";

import { useCounterStore } from "@/stores/useCounterStore";

export function Counter() {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <section className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-lg">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">
          Zustand Example
        </p>
        <h1 className="text-3xl font-semibold text-slate-50">Shared Counter</h1>
        <p className="text-sm text-slate-400">
          This interactive counter demonstrates global client-side state powered by Zustand.
        </p>
      </header>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={decrement}
          className="rounded-full bg-slate-800 px-4 py-2 text-lg font-semibold text-slate-200 transition hover:bg-slate-700"
        >
          -
        </button>
        <p className="text-4xl font-bold tabular-nums text-emerald-400" aria-live="polite">
          {count}
        </p>
        <button
          type="button"
          onClick={increment}
          className="rounded-full bg-emerald-600 px-4 py-2 text-lg font-semibold text-emerald-50 transition hover:bg-emerald-500"
        >
          +
        </button>
      </div>
      <div>
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
        >
          Reset Counter
        </button>
      </div>
    </section>
  );
}
