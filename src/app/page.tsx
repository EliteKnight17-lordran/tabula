export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
        Student workspace
      </p>
      <h1 className="mt-3 text-5xl font-bold tracking-tight">Tabula</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        A simpler place to organize courses, assignments, and academic
        deadlines. The project foundation is in place; course and assignment
        workflows are the next milestone.
      </p>
      <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Milestone 1</h2>
        <p className="mt-2 text-sm text-slate-600">
          Course management, assignment tracking, deadline visibility, and
          filtering.
        </p>
        <p className="mt-4 text-xs font-medium uppercase tracking-wide text-amber-700">
          Foundation scaffold — feature implementation pending
        </p>
      </div>
    </main>
  );
}
