import Link from "next/link";
import { PAGES, type PagePath } from "@/lib/pages";
import { serviceSchema } from "@/lib/schema";
import { BookSection } from "./BookSection";
import { CtaButtons } from "./CtaButtons";
import { Faq } from "./Faq";
import { JsonLd } from "./JsonLd";
import { PageIntro } from "./PageIntro";

type Props = {
  path: PagePath;
  title: string;
  lead: string;
  schema: { name: string; type: string | string[] };
  treatment: string;
  faq: { q: string; a: React.ReactNode }[];
  related: PagePath[];
  children: React.ReactNode;
};

export function ServicePage({ path, title, lead, schema, treatment, faq, related, children }: Props) {
  return (
    <>
      <JsonLd data={serviceSchema(path, schema.name, schema.type)} />
      <PageIntro trail={["/", "/services/", path]} title={title}>
        <p className="lead">{lead}</p>
        <CtaButtons message={`Hello, I would like to book: ${schema.name}.`} />
      </PageIntro>
      {children}
      <Faq items={faq} />
      <BookSection treatment={treatment} />
      <section className="wrap section">
        <h2>Other treatments</h2>
        <ul className="plainlinks">{related.map((p) => <li key={p}><Link href={p}>{PAGES[p].label}</Link></li>)}</ul>
      </section>
    </>
  );
}
