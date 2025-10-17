import { Counter } from "@/components/Counter";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-slate-50">Welcome to the Monorepo</h1>
        <p className="max-w-2xl text-lg text-slate-300">
          The frontend is built with Next.js 15, TailwindCSS, and Zustand. The accompanying ML service is
          powered by FastAPI. Use the counter below to verify that interactive client components are
          working as expected.
        </p>
      </section>
      <Counter />
      <section className="space-y-2 text-sm text-slate-400">
        <p>Next steps:</p>
        <ul className="list-inside list-disc space-y-1">
          <li>
            Update <code>.env</code> to point the frontend to running backend services.
          </li>
          <li>Start the FastAPI service in <code>services/ml</code> using Poetry and Uvicorn.</li>
          <li>Extend the Zustand store with domain-specific state or connect to backend APIs.</li>
        </ul>
      </section>
    </div>
  );
}
