export type DocsContent = {
  title: string;
  lead?: string;
  sections: { title: string; paragraphs?: React.ReactNode[]; items?: string[] }[];
};

export function DocsPage({ title, lead, sections }: DocsContent) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{title}</h1>
      {lead && <p className="max-w-[46rem]">{lead}</p>}
      {sections.map((section) => (
        <section key={section.title} className="max-w-[46rem] space-y-2">
          <h2 className="text-lg font-bold">{section.title}</h2>
          {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {section.items && (
            <ul className="list-disc pl-5 space-y-2">
              {section.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
