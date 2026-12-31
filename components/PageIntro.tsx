import Link from "next/link";
import { PAGES, type PagePath } from "@/lib/pages";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

export function PageIntro({ trail, title, children }: { trail: PagePath[]; title: string; children: React.ReactNode }) {
  return (
    <section className="intro" data-loc="intro">
      <JsonLd data={breadcrumbSchema(trail)} />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            {trail.map((path, i) => (
              <li key={path}>{i < trail.length - 1 ? <Link href={path}>{PAGES[path].label}</Link> : <span aria-current="page">{PAGES[path].label}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
