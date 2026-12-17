"use client";
import { useEffect, useRef, useState } from "react";
import { useWedding } from "./WeddingProvider";
import { weekdayOf } from "@/lib/date";
import Monogram from "./Monogram";
import CoupleName from "./CoupleName";
import { defaultWedding } from "@/lib/wedding";

// Opening screen: a coral "Wedding Passport" over a dotted world map with planes leaving dashed trails.
// closed (tap the cover) → opening (the cover swings open) → rising (the entry stamp lands) → ready (button) → leaving → open
export type Stage = "closed" | "opening" | "rising" | "ready" | "leaving" | "open";

const shortDate = (iso: string) => { const [y, m, d] = iso.slice(0, 10).split("-"); return `${m}.${d}.${y.slice(2)}`; };

export default function PassportIntro({ stage, onOpen, onView }: { stage: Stage; guest?: string; onOpen: () => void; onView: () => void }) {
  const w = useWedding();
  const o = { ...defaultWedding.opening, ...w.opening };
  const pp = w.passport;
  const photo = pp.photo || w.photos.slots.card.d || w.photos.slots.card.m;
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => { setDays(Math.floor((new Date(w.dateISO).getTime() - Date.now()) / 86_400_000)); }, [w.dateISO]);
  const cta = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (stage === "ready") cta.current?.focus({ preventScroll: true }); }, [stage]);
  const date = shortDate(w.dateISO);

  return (
    <div className={`intro ppi stage-${stage}`}>
      <div className="ppi-bg" />
      {/* the couple's collage, faint under the coral, behind the map and the planes */}
      <div className="ppi-collage" aria-hidden>
        {w.photos.collage.slice(0, 12).map((src, i) => <img key={i} src={src} alt="" decoding="async" />)}
      </div>
      <div className="ppi-map" aria-hidden />
      <Flights />

      <div className="ppi-content">
        <button type="button" className="ppb" onClick={onOpen} aria-label="Open the passport" disabled={stage !== "closed"}>
          {/* inside: the data page, under the cover */}
          <span className="ppb-page">
            <span className="ppb-sheet">
              <span className="ppb-head">
                <span className="ppb-head-title">{pp.title}</span>
                <span className="ppb-no">No. {pp.number}</span>
              </span>
              <span className="ppb-main">
                <span className="ppb-photo">{photo && <img src={photo} alt={`${w.groom} and ${w.bride}`} decoding="async" />}<i className="ppb-holo" /></span>
                <span className="ppb-fields">
                  <Field k="Type" v={pp.type} n={1} />
                  <Field k="Groom" v={w.groomFull} n={2} />
                  <Field k="Bride" v={w.brideFull} n={3} />
                </span>
              </span>
              <span className="ppb-rows">
                <Field k="Date" v={date.replace(/\./g, " · ")} sub={`${weekdayOf(w)}, ${w.dateLabel}`} n={4} />
                <Field k="Arrival" v={pp.arrival} n={5} />
                <Field k={w.ceremony.label} v={w.ceremony.name} sub={w.ceremony.address} n={6} />
                <Field k={w.reception.label} v={w.reception.name} sub={w.reception.address} n={7} />
                <Field k="Issued At" v={w.ceremony.address} n={8} />
                <Field k="Valid Until" v="Forever" sub="& always" n={9} />
              </span>
              {/* the holders' signatures, written in */}
              <span className="ppb-sign" style={{ ["--n" as string]: 10 }}>
                {/* first names only ("Ann", not "Ann Charisse"), so the signature fits on its line */}
                <span className="ppb-sign-names">{w.groom.trim().split(/\s+/)[0]} &amp; {w.bride.trim().split(/\s+/)[0]}</span>
                <span className="ppb-k">Signature of Holders</span>
              </span>
              {/* bottom of the page: the entry stamp in its own corner (bottom left, clear of the text), the barcode beside it */}
              <span className="ppb-bottom">
                <span className="ppb-stamp" aria-hidden><Stamp date={date} mono={w.monogram.join(" · ")} /></span>
                <span className="ppb-foot" aria-hidden>
                  <Barcode seed={`${pp.number}${w.groomFull}${w.brideFull}`} />
                  <span className="ppb-foot-no">{pp.number.split("").join(" ")}</span>
                </span>
              </span>
              <span className="ppb-mrz" aria-hidden>P&lt;WED{w.groom.toUpperCase()}&lt;&lt;{w.bride.toUpperCase().replace(/\s+/g, "<")}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span>
            </span>
          </span>

          {/* the cover: front (title, crest, names) and the inside of the cover */}
          <span className="ppb-cover">
            <span className="ppb-front">
              <span className="ppb-wedding">Wedding</span>
              <span className="ppb-title">Passport</span>
              <span className="ppb-crest" role="img" aria-label={`${w.monogram.join(" & ")} monogram`} />
              <span className="ppb-to">To the marriage of</span>
              <span className="ppb-names"><CoupleName tone="light" /></span>
              <span className="ppb-date">{date.replace(/\./g, " . ")}</span>
              <Chip />
            </span>
            {/* inside of the cover: the verse, and a "Save the Date" stub along the spine edge (stays in view on phones) */}
            <span className="ppb-inside">
              <span className="ppb-inside-body">
                <span className="ppb-inside-mono"><Monogram /></span>
                <span className="ppb-verse">{pp.verse}</span>
                <span className="ppb-ref">{pp.verseRef}</span>
              </span>
              <span className="ppb-stub" aria-hidden><i /><span>Save the Date</span><small>{date}</small></span>
            </span>
          </span>
        </button>
      </div>

      {/* "Tap the passport to open": plain bold lettering at the bottom of the screen, where the button appears later */}
      {o.hint && <p className="intro-hint ppi-hint">{o.hint}</p>}

      <div className="intro-cta-wrap" aria-hidden={stage !== "ready"}>
        {o.countdown !== false && days !== null && days >= 0 && (
          <p className="intro-count">
            {days === 0 ? <span className="intro-count-txt">{o.todayText}</span>
              : <><b>{days}</b><span className="intro-count-txt">{days === 1 ? "day" : "days"} {o.countText}</span></>}
          </p>
        )}
        <button ref={cta} type="button" className="intro-cta" onClick={onView} tabIndex={stage === "ready" ? 0 : -1}>
          <span className="intro-cta-label">{o.button || "View Invitation"}</span>
          <span className="intro-cta-arrow" aria-hidden>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </button>
      </div>
    </div>
  );
}

function Field({ k, v, sub, n = 0 }: { k: string; v: string; sub?: string; n?: number }) {
  return (
    <span className="ppb-field" style={{ ["--n" as string]: n }}>
      <span className="ppb-k">{k}</span>
      <span className="ppb-v">{v}</span>
      {sub && <span className="ppb-sub">{sub}</span>}
    </span>
  );
}

/* Flights over the map: each plane flies its route, drawing a dashed trail behind it that then fades from the start. */
const ROUTES = [
  { d: "M-60 260 C 180 90, 420 110, 560 250 S 860 420, 1080 300", dur: 14, begin: 0 },
  { d: "M1060 120 C 860 260, 700 60, 520 150 S 200 260, -60 170", dur: 17, begin: 4 },
  { d: "M-40 820 C 200 640, 380 760, 520 680 S 800 520, 1060 640", dur: 15, begin: 8 },
  { d: "M1040 900 C 820 760, 640 940, 460 830 S 160 700, -60 760", dur: 18, begin: 2 },
  { d: "M300 1060 C 260 860, 420 760, 380 560 S 460 260, 620 -60", dur: 20, begin: 11 },
];
const PLANE = "M10 0 L3 2 L-2 9 L-4.5 9 L-1.5 2 L-6 2 L-8 4.5 L-9.5 4.5 L-8.2 0 L-9.5 -4.5 L-8 -4.5 L-6 -2 L-1.5 -2 L-4.5 -9 L-2 -9 L3 -2 Z";

export function Flights({ id = "trail", className = "ppi-flights", only }: { id?: string; className?: string; only?: number[] }) {
  const routes = only ? ROUTES.filter((_, i) => only.includes(i)) : ROUTES;
  return (
    <svg className={className} viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        {routes.map((r, i) => (
          <mask key={i} id={`${id}-${i}`} maskUnits="userSpaceOnUse" x="-200" y="-200" width="1400" height="1400">
            <path d={r.d} pathLength={100} fill="none" stroke="#fff" strokeWidth="8" strokeDasharray="100 100" strokeDashoffset={100}>
              <animate attributeName="stroke-dashoffset" values="100;0;0;-100" keyTimes="0;.62;.7;1" dur={`${r.dur}s`} begin={`${r.begin}s`} repeatCount="indefinite" fill="freeze" />
            </path>
          </mask>
        ))}
      </defs>
      {routes.map((r, i) => (
        <g key={i}>
          <path d={r.d} className="ppi-trail" mask={`url(#${id}-${i})`} />
          <g className="ppi-plane" opacity="0">
            <path d={PLANE} transform="scale(1.35)" />
            <animateMotion path={r.d} rotate="auto" keyPoints="0;1;1" keyTimes="0;.62;1" calcMode="linear" dur={`${r.dur}s`} begin={`${r.begin}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.58;.62;1" dur={`${r.dur}s`} begin={`${r.begin}s`} repeatCount="indefinite" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/* A barcode drawn from the passport details (same bars on every visit): Code-128-style guard bars at both ends,
   bars and spaces 1–4 modules wide, the middle guard taller like a printed ticket. */
function Barcode({ seed }: { seed: string }) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const next = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
  const GUARD = [2, 1, 1, 2, 3, 2]; // start/stop pattern (bar, space, bar, …)
  const body: number[] = [];
  for (let i = 0; i < 66; i++) body.push(1 + Math.floor(next() ** 1.6 * 4));
  const runs = [...GUARD, 1, ...body, 1, ...GUARD.slice().reverse()];
  const bars: [number, number, boolean][] = [];
  let x = 0;
  runs.forEach((m, i) => {
    if (i % 2 === 0) bars.push([x, m, i < GUARD.length || i >= runs.length - GUARD.length]);
    x += m;
  });
  return (
    <svg className="ppb-barcode" viewBox={`0 0 ${x} 24`} preserveAspectRatio="none" aria-hidden>
      {bars.map(([bx, bw, guard], i) => <rect key={i} x={bx} width={bw} height={guard ? 24 : 21} />)}
    </svg>
  );
}

/* the entry stamp: a rubber-stamp impression — double ring, text around the rim, "Admitted" across a band,
   the date beneath; a noise mask leaves the ink patchy like a real stamp */
export function Stamp({ date, mono, word = "ADMITTED", rim = "✦ WEDDING PASSPORT ✦ PORT OF ENTRY", wordSize = 14 }: { date: string; mono: string; word?: string; rim?: string; wordSize?: number }) {
  return (
    <svg viewBox="0 0 120 120" className="ppb-stamp-svg">
      <defs>
        <path id="ppb-stamp-rim" d="M60 60 m-45 0 a45 45 0 1 1 90 0 a45 45 0 1 1 -90 0" />
        <filter id="ppb-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.3 1.55" result="holes" />
          <feComposite in="SourceGraphic" in2="holes" operator="in" />
        </filter>
      </defs>
      <g filter="url(#ppb-ink)" fill="currentColor" stroke="currentColor">
        <circle cx="60" cy="60" r="57" fill="none" strokeWidth="3.2" />
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="1" />
        <circle cx="60" cy="60" r="35" fill="none" strokeWidth="1" />
        <text fontSize="9.6" fontWeight="600" stroke="none" className="ppb-stamp-rim">
          <textPath href="#ppb-stamp-rim" startOffset="0" textLength="276" lengthAdjust="spacing">{rim}</textPath>
        </text>
        <text x="60" y="44" textAnchor="middle" fontSize="7" stroke="none" letterSpacing="1.6">✦ ✦ ✦</text>
        <rect x="14" y="50" width="92" height="18" fill="none" strokeWidth="1.6" />
        <text x="60" y="64.5" textAnchor="middle" fontSize={wordSize} fontWeight="700" stroke="none" letterSpacing="1.6" className="ppb-stamp-word">{word}</text>
        <text x="60" y="80" textAnchor="middle" fontSize="8.6" stroke="none" letterSpacing="1" className="ppb-stamp-date">{date}</text>
        <text x="60" y="89.5" textAnchor="middle" fontSize="6.6" stroke="none" letterSpacing="1.4" className="ppb-stamp-date">{mono}</text>
      </g>
    </svg>
  );
}

/* the e-passport chip symbol */
function Chip() {
  return (
    <svg className="ppb-chip" viewBox="0 0 40 26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="1" y="1" width="38" height="24" rx="3" />
      <path d="M1 9 H14 M26 9 H39 M1 17 H14 M26 17 H39" />
      <circle cx="20" cy="13" r="5.5" />
    </svg>
  );
}
