export function ReferenceList({ references }: { references: string[] }) {
  return (
    <ul className="max-w-[60rem] space-y-3">
      {references.map((reference) => (
        <li key={reference} className="border-l-3 border-input px-3 italic">{reference}</li>
      ))}
    </ul>
  );
}
