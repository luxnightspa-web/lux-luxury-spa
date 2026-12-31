export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <section className="wrap section narrow">
      <h2>Questions guests ask</h2>
      {items.map(({ q, a }) => (
        <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>
      ))}
    </section>
  );
}
