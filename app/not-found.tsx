import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";

export const metadata = { title: "Page not found | Lux Luxury Spa", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="intro"><div className="wrap">
      <h1>This page does not exist</h1>
      <p className="lead">The address may have changed. <Link href="/">Go to the home page</Link>, <Link href="/services/">see our services</Link>, or call us.</p>
      <CtaButtons />
    </div></section>
  );
}
