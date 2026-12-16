"use client";
import { useWedding } from "./WeddingProvider";
import CoupleName from "./CoupleName";
import { Stamp } from "./PassportIntro";
import { weekdayOf } from "@/lib/date";

// Machine-readable line along the foot of the data page: letters, digits and "<" only.
const mrz = (s: string) => s.toUpperCase().replace(/&/g, "<").replace(/[^A-Z0-9<]+/g, "<");
const surname = (full: string) => full.trim().split(/\s+/).pop() ?? "";
/** "2027-01-05T…" → "01.05.27" */
export const shortDate = (iso: string, sep = ".") => { const [y, m, d] = iso.slice(0, 10).split("-"); return [m, d, y.slice(2)].join(sep); };

/** "Passport to Marriage": the invitation message, then the passport's data page with the couple's details,
 *  an entry stamp and the Bible verse — as on the couple's printed passport. */
export default function Invitation() {
  const w = useWedding();
  const pp = w.passport;
  const line1 = mrz(`P<PHL${surname(w.groomFull)}<<${surname(w.brideFull)}`).padEnd(44, "<").slice(0, 44);
  const line2 = mrz(`${pp.number}<${pp.type}`).padEnd(44, "<").slice(0, 44);
  const fields: [string, string][] = [
    ["Type", pp.type],
    ["Passport No.", pp.number],
    ["Groom’s Name", w.groomFull],
    ["Bride’s Name", w.brideFull],
    ["Date", `${weekdayOf(w)}, ${w.dateLabel}`],
    ["Time of Arrival", pp.arrival],
  ];

  return (
    <section id="invitation" className="invite pp-section center">
      <div className="pp-intro narrow reveal">
        <p className="pp-plan">In God&rsquo;s Perfect Plan</p>
        <p className="pp-we">We,</p>
        <h2 className="pp-names"><CoupleName tone="light" /></h2>
        <p className="pp-lead">would love to celebrate this special day with you.</p>
        <p className="invite-text">{w.invitation}</p>
      </div>

      <article className="pp-page reveal" aria-label={pp.title}>
        <header className="pp-band">
          <span>{pp.title}</span>
          <span className="pp-band-no">{pp.number}</span>
        </header>
        <div className="pp-body">
          <figure className="pp-photo">
            <img src={pp.photo || "/monogram/seal.webp"} alt={`${w.groom} and ${w.bride}`} loading="lazy" decoding="async" />
            <figcaption>Holders</figcaption>
          </figure>
          <dl className="pp-fields">
            {fields.map(([k, v]) => (
              <div key={k} className="pp-field">
                <dt className="pp-label">{k}</dt>
                <dd className="pp-value">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <dl className="pp-venues">
          <div className="pp-field">
            <dt className="pp-label">{w.ceremony.label}</dt>
            <dd className="pp-value">{w.ceremony.name}<small>{w.ceremony.address}</small></dd>
          </div>
          <div className="pp-field">
            <dt className="pp-label">{w.reception.label}</dt>
            <dd className="pp-value">{w.reception.name}<small>{w.reception.address}</small></dd>
          </div>
        </dl>
        {/* the entry stamp: bottom left of the page, in its own space so no text sits under it */}
        <div className="pp-foot" aria-hidden><span className="pp-stamp-entry"><Stamp date={shortDate(w.dateISO)} mono={w.monogram.join(" · ")} /></span></div>
        <p className="pp-mrz" aria-hidden><span>{line1}</span><span>{line2}</span></p>
      </article>

      {pp.verse && (
        <blockquote className="pp-verse reveal">
          <p>{pp.verse}</p>
          <cite>{pp.verseRef}</cite>
        </blockquote>
      )}
    </section>
  );
}
