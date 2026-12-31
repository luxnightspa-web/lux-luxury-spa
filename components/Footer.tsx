import Link from "next/link";
import { PAGES, type PagePath } from "@/lib/pages";
import { Nap } from "./Nap";

const LINKS = (Object.keys(PAGES) as PagePath[]).filter((p) => p !== "/");

export function Footer() {
  return (
    <footer className="footer" data-loc="footer">
      <div className="wrap footer-grid">
        <Nap directions />
        <nav aria-label="Footer">
          {LINKS.map((path) => <Link key={path} href={path}>{PAGES[path].label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
