"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { SITE, TEL_HREF, whatsappHref } from "@/lib/site";
import { trackBookingSubmit } from "@/lib/tracking";

export const TREATMENTS = ["Full body massage", "Couple spa suite", "Aromatherapy massage", "Deep tissue massage", "Herbal massage", "Help me choose"];

/**
 * Builds a WhatsApp message in the visitor's browser. Nothing is stored or sent to a server.
 * The visitor still has to press send in WhatsApp, so the copy never says "booked".
 */
export function BookingForm({ treatment = "Full body massage" }: { treatment?: string }) {
  const [time, setTime] = useState("");
  const [minDate, setMinDate] = useState<string>();
  const [sentUrl, setSentUrl] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMinDate(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date()));
    const onHour = (e: Event) => {
      setTime((e as CustomEvent<string>).detail);
      nameRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("lux:hour", onHour);
    return () => window.removeEventListener("lux:hour", onHour);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const url = whatsappHref(
      [
        `Hello ${SITE.name}, I would like to book a visit.`,
        `Name: ${get("name")}`,
        `Treatment: ${get("treatment")}`,
        `Date: ${get("date")}`,
        `Time: ${get("time")}`,
        `Guests: ${get("guests")}`,
      ].join("\n"),
    );
    trackBookingSubmit(get("treatment"));
    setSentUrl(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form className="form" onSubmit={onSubmit} data-loc="booking_form">
      <label className="wide">Your name<input ref={nameRef} name="name" autoComplete="name" required maxLength={80} /></label>
      <label className="wide">Treatment
        <select name="treatment" defaultValue={treatment}>{TREATMENTS.map((t) => <option key={t}>{t}</option>)}</select>
      </label>
      <label>Date<input type="date" name="date" min={minDate} required /></label>
      <label>Time<input type="time" name="time" value={time} onChange={(e) => setTime(e.target.value)} required /></label>
      <label className="wide">Guests
        <select name="guests" defaultValue={treatment === "Couple spa suite" ? "2" : "1"}><option>1</option><option>2</option></select>
      </label>
      <button className="btn btn-lamp wide" type="submit">Open in WhatsApp</button>
      <p className="wide hint" role="status">
        {sentUrl ? (
          <>Press send in WhatsApp to reach us. If it did not open, <button type="button" className="textlink" onClick={() => { window.location.href = sentUrl; }}>try again</button> or <a href={TEL_HREF}>call {SITE.phoneDisplay}</a>.</>
        ) : (
          "Your request opens as a WhatsApp message for you to send. We reply to confirm the slot."
        )}
      </p>
      <noscript><p className="wide">To book, call <a href={TEL_HREF}>{SITE.phoneDisplay}</a>.</p></noscript>
    </form>
  );
}
