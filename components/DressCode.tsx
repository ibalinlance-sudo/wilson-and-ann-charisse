"use client";
import Photo from "./Photo";
import SectionDeco from "./SectionDeco";
import { useWedding } from "./WeddingProvider";
import { shortDate } from "./Invitation";
import { Stamp } from "./PassportIntro";

// Attire, as on the couple's printed passport: each group is a small "visa page" with a stamp in the corner.
// (Fixed text from the invitation; not driven by saved dashboard content.)
type Row = { who: string; stamp: string; img: string; imgAlt: string; side?: boolean; parts: { label?: string; lines: string[] }[] };

const ROWS: Row[] = [
  {
    who: "Principal Sponsors",
    stamp: "Formal",
    img: "/images/details/principal-sponsors-attire.webp",
    imgAlt: "A lady in a Filipiniana gown and a gentleman in a traditional barong with black slacks",
    side: true, // tall figures: beside the wording
    parts: [
      { label: "For the Gentlemen", lines: ["Traditional Barong with Black Slacks"] },
      { label: "For the Ladies", lines: ["Filipiniana"] },
    ],
  },
  {
    who: "Guests",
    stamp: "Welcome",
    img: "/images/details/guest-attire.webp",
    imgAlt: "Guests in semi-formal and casual attire in soft browns, beige and rust",
    parts: [{ lines: ["Semi Formal or Casual", "No color coding"] }],
  },
];

export default function DressCode() {
  const w = useWedding();
  const date = shortDate(w.dateISO);
  return (
    <section id="dress-code" className="sec-cream">
      <div className="dress-hero">
        <div className="bg-photo"><Photo name="dresscode" alt="" /></div>
        <div className="shade" />
        <div className="inner reveal">
          <p className="eyebrow">What to Wear</p>
          <h2 className="title">Attire</h2>
          <div className="rule" />
        </div>
      </div>
      <div className="section dress-body has-deco" style={{ paddingTop: 8 }}>
        <SectionDeco spots={["bl"]} frame={false} />
        <div className="dc-visas">
          {ROWS.map((r) => (
            <article key={r.who} className={`dc-visa reveal ${r.side ? "is-side" : ""}`}>
              <img className="dc-visa-img" src={r.img} alt={r.imgAlt} loading="lazy" decoding="async" />
              <p className="pp-label">Visa · Attire</p>
              <h3 className="dc-who">{r.who}</h3>
              {r.parts.map((p, i) => (
                <div key={i} className="dc-part">
                  {p.label && <p className="dc-for">{p.label}</p>}
                  {p.lines.map((l) => <p key={l} className="dc-line">{l}</p>)}
                </div>
              ))}
              {/* the visa stamp: pressed into the bottom-right corner once the page comes into view */}
              <span className="dc-stamp" aria-hidden>
                <Stamp date={date} mono={w.monogram.join(" · ")} word={r.stamp.toUpperCase()} rim={`✦ ${r.who.toUpperCase()} ✦ ATTIRE VISA`} />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
