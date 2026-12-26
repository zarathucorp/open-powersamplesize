export function DocsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="max-w-[46rem] space-y-2">
      <h2 className="text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}
