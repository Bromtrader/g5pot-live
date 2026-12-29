"use client";
import { useState } from "react";
import { PLACEHOLDER_EVENTS } from "@/lib/placeholders";

export default function EventsPage() {
  const [msg, setMsg] = useState("");
  async function rsvp(e: React.FormEvent<HTMLFormElement>, eventId: string) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ eventId, name: fd.get("name"), email: fd.get("email") }),
    });
    setMsg(res.ok ? "RSVP received." : "Could not RSVP — check details and try again.");
  }
  return (
    <>
      <p className="eyebrow">CH 03 · Tickets</p>
      <h1 style={{ fontSize: "clamp(3rem,10vw,6rem)" }}>Events</h1>
      {msg && <p className="notice" role="status">{msg}</p>}
      <section className="section"><div className="grid">
        {PLACEHOLDER_EVENTS.map((ev) => (
          <article key={ev.id} className="ticket">
            <small className="eyebrow">{ev.status} · Admit one</small>
            <h3>{ev.title}</h3>
            <p>{ev.date} · {ev.venue}</p>
            <div className="tape-thumb tape-thumb-empty" style={{ marginTop: "1rem" }}>[PLACEHOLDER photo]</div>
            {ev.status === "upcoming" && (
              <form className="stub" onSubmit={(e) => rsvp(e, ev.id)}>
                <label>Name<input name="name" required maxLength={100} /></label>
                <label>Email<input name="email" type="email" required /></label>
                <button type="submit">RSVP / Ticket</button>
              </form>
            )}
          </article>
        ))}
      </div></section>
    </>
  );
}
