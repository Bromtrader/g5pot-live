import Link from "next/link";
import { getEpisodes } from "@/lib/youtube";
import { PLACEHOLDER_EVENTS, PLACEHOLDER_PRODUCTS, SCHEDULE } from "@/lib/placeholders";
import EpisodeTape from "@/components/EpisodeTape";

export const revalidate = 3600;

export default async function Home() {
  const episodes = await getEpisodes(6);
  return (
    <>
      <section className="hero">
        <p className="eyebrow">CH 01 · The Broadcast</p>
        <h1>G5POT<span>LIVE</span></h1>
        <p>[PLACEHOLDER tagline — set in Admin]</p>
      </section>

      <section className="section">
        <h2>Programme Guide</h2>
        <div className="guide">
          {SCHEDULE.map((s, i) => (
            <div key={s.day} className={`guide-row ${i === 0 ? "live" : ""}`}>
              <div><small>{s.day}</small><div>{s.show}</div></div>
              <div>{i === 0 ? <span className="on-air"><i />NEXT / LIVE</span> : s.time}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Latest Tapes</h2>
        <div className="grid">
          {episodes.map((ep, i) => <EpisodeTape key={ep.id} episode={ep} index={i} />)}
        </div>
        <p style={{ marginTop: "1rem" }}><Link href="/episodes">All episodes →</Link></p>
      </section>

      <section className="section">
        <h2>Upcoming Events</h2>
        <div className="grid">
          {PLACEHOLDER_EVENTS.filter((e) => e.status === "upcoming").map((e) => (
            <article key={e.id} className="ticket">
              <small className="eyebrow">Admit one</small>
              <h3>{e.title}</h3>
              <p>{e.date} · {e.venue}</p>
              <div className="stub"><Link href="/events">RSVP →</Link></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Featured Merch</h2>
        <div className="grid">
          {PLACEHOLDER_PRODUCTS.map((p) => (
            <article key={p.id} className="tape">
              <div className="tape-thumb tape-thumb-empty">[PLACEHOLDER photo]</div>
              <h3>{p.name}</h3>
              <p>KES {p.priceKes.toLocaleString()} [PLACEHOLDER price]</p>
              <Link href="/shop">Shop →</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
