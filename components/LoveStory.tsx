"use client";
// Love story: a timeline of chapters (year · title · subtitle · story · photos), edited in the dashboard's Love Story tab.
// Scroll: a golden line draws down the timeline as you read. Each chapter plays its entry every time it comes on
// screen: the year's dot pops, the photo stack drops in from its side and fans out, then the words rise in one by one.
// Theme: a travel passport — dashed flight route with a plane riding the scroll, cream "visa page" cards, stamped years.
// Phones keep the left/right alternation: photo and heading side by side across a centre line, the story below.
// A chapter with several photos shows them as a stack of prints that shuffles by itself (or on tap).
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useWedding } from "./WeddingProvider";
import { chapterPhotos, photoSide } from "@/lib/wedding";
import SectionDeco from "./SectionDeco";
import Bubbles from "./Bubbles";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A chapter's photos as a stack of white-bordered prints; the top one is tossed to the back every few seconds. */
function StoryPhotos({ photos, title }: { photos: string[]; title: string }) {
  const n = photos.length;
  const box = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [inView, setInView] = useState(false);
  const [shuffling, setShuffling] = useState(false); // the entry's fan-out delay applies until the first shuffle

  const next = () => {
    if (n < 2) return;
    setShuffling(true);
    setLeaving(top);
    setTop((t) => (t + 1) % n);
  };

  // only shuffle while the stack is on screen
  useEffect(() => {
    const el = box.current;
    if (!el || n < 2 || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting && e.intersectionRatio >= 0.4);
      if (!e.isIntersecting) setShuffling(false); // off screen: the entry (and its fan-out) plays again next time
    }, { threshold: [0, 0.4] });
    io.observe(el);
    return () => io.disconnect();
  }, [n]);

  useEffect(() => {
    if (!inView || n < 2 || reduced()) return;
    const t = window.setTimeout(next, shuffling ? 3600 : 4400); // first shuffle waits for the entry to finish
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, top, n, shuffling]);

  useEffect(() => {
    if (leaving === null) return;
    const t = window.setTimeout(() => setLeaving(null), 900);
    return () => window.clearTimeout(t);
  }, [leaving]);

  return (
    <div ref={box} className={`story-photos ${n > 1 ? "is-stack" : ""} ${shuffling ? "is-shuffling" : ""}`}
      {...(n > 1 ? { role: "button", tabIndex: 0, "aria-label": `${title}: show the next photo (${top + 1} of ${n})`,
        onClick: next, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); next(); } } } : {})}>
      {photos.map((src, k) => {
        const d = (k - top + n) % n;
        return (
          <figure key={src + k} data-d={Math.min(d, 3)} aria-hidden={d !== 0}
            className={`story-print ${k === leaving ? "is-leaving" : ""}`} style={{ zIndex: n - d }}>
            <span className="story-shot">
              {/* soft blurred copy fills the frame, so a landscape or portrait photo shows whole, never cropped */}
              <Image className="story-fill" src={src} alt="" width={0} height={0} sizes="64px" quality={40}
                loading={d === 0 ? "eager" : "lazy"} unoptimized={!src.startsWith("/")} />
              <Image className="story-img" src={src} alt={d === 0 ? title : ""} width={0} height={0}
                sizes="(max-width: 759px) 48vw, 380px" quality={78}
                loading={d < 2 ? "eager" : "lazy"} fetchPriority="low" unoptimized={!src.startsWith("/")} />
            </span>
          </figure>
        );
      })}
      {n > 1 && (
        <span className="story-dots" aria-hidden>
          {photos.map((_, k) => <i key={k} className={k === top ? "on" : ""} />)}
        </span>
      )}
    </div>
  );
}

// a small airliner, nose pointing up (rotated in CSS)
const PLANE = "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z";

/** The passport backdrop: faint ink stamps (one per chapter year) and little planes drifting across on dashed trails. */
function StorySky({ years }: { years: string[] }) {
  const stamps = years.slice(0, 6);
  return (
    <div className="story-sky" aria-hidden>
      {stamps.map((y, k) => (
        <svg key={k} className={`story-stamp story-stamp-${k % 2 ? "rect" : "round"}`} viewBox="0 0 120 120"
          style={{ top: `${8 + (k * 84) / Math.max(stamps.length, 1)}%`, [k % 2 ? "right" : "left"]: `${k % 3 ? 2 : 5}%`, rotate: `${k % 2 ? 9 : -12}deg` } as React.CSSProperties}>
          {k % 2 ? (
            <>
              <rect x="8" y="26" width="104" height="68" rx="8" />
              <rect x="14" y="32" width="92" height="56" rx="5" />
              <text x="60" y="47" className="t-sm">DEPARTURE</text>
              <text x="60" y="71" className="t-lg">{y}</text>
              <text x="60" y="83" className="t-sm">✈ WITH LOVE</text>
            </>
          ) : (
            <>
              <circle cx="60" cy="60" r="52" />
              <circle cx="60" cy="60" r="40" />
              <path id={`ring${k}`} d="M60 14a46 46 0 1 1 0 92a46 46 0 1 1 0-92" fill="none" stroke="none" />
              <text className="t-sm"><textPath href={`#ring${k}`} startOffset="50%">ARRIVED · OUR LOVE STORY · ARRIVED ·</textPath></text>
              <text x="60" y="68" className="t-lg">{y}</text>
            </>
          )}
        </svg>
      ))}
      {[0, 1, 2].map((k) => (
        <span key={k} className={`story-jet story-jet-${k}`}>
          <svg viewBox="0 0 24 24"><path d={PLANE} /></svg>
        </span>
      ))}
    </div>
  );
}

export default function LoveStory() {
  const { loveStory } = useWedding();
  const chapters = (loveStory?.chapters ?? []).filter((c) => c.title || c.text || chapterPhotos(c).length);
  const line = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = line.current;
    if (!ol) return;
    // watch the still outer slot (li), never the moving parts inside: some in-app browsers (Messenger, Instagram)
    // measure an element pushed off to the side and turned as "not visible", so it would never appear
    const items = Array.from(ol.querySelectorAll<HTMLElement>(".story-slot"));
    if (reduced() || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("seen"));
      ol.style.setProperty("--progress", "1");
      return;
    }
    // reveal when a chapter comes on screen; reset once it is fully off screen, so it plays again next time
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.intersectionRatio >= 0.12 || (e.isIntersecting && e.intersectionRect.height > window.innerHeight * 0.3)) e.target.classList.add("seen");
      else if (!e.isIntersecting) e.target.classList.remove("seen");
    }), { threshold: [0, 0.12, 0.3] });

    // the timeline line fills down to the middle of the screen as you scroll
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = ol.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      ol.style.setProperty("--progress", p.toFixed(4));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };

    // wait until the envelope intro is gone, so no chapter plays its entry behind it
    let mo: MutationObserver | undefined;
    const start = () => {
      items.forEach((el) => io.observe(el));
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      paint();
    };
    if (document.body.classList.contains("locked")) {
      mo = new MutationObserver(() => {
        if (!document.body.classList.contains("locked")) { mo?.disconnect(); start(); }
      });
      mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    } else start();
    return () => {
      io.disconnect(); mo?.disconnect();
      window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [chapters.length]);

  if (!chapters.length) return null;

  return (
    <section id="love-story" className="section sec-cream grain story has-deco">
      <SectionDeco spots={["tr", "bl", "ml"]} />
      <Bubbles variant="scatter" />
      <StorySky years={Array.from(new Set(chapters.map((c) => (c.when || "").trim()).filter(Boolean)))} />
      <div className="container">
        <header className="sec-head reveal">
          <p className="eyebrow">{loveStory.eyebrow}</p>
          <h2 className="title">{loveStory.title}</h2>
          <div className="rule" />
          {loveStory.intro && <p className="lead story-intro">{loveStory.intro}</p>}
        </header>

        <ol ref={line} className="story-line">
          {chapters.map((c, i) => {
            const photos = chapterPhotos(c);
            const last = i === chapters.length - 1;
            const paras = (c.text || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
            return (
              <li key={i} className={`story-slot ${photos.length ? "" : "no-photo"} ${last && !photos.length ? "is-finale" : ""}`}>
                <span className="story-node" aria-hidden>
                  <svg viewBox="0 0 24 24" width="12" height="12"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.6.3.5 1.1.5 1.4 0 1-1.5 2.5-2.6 4.6-2.6 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21Z" /></svg>
                </span>
                <div className={`story-item ${photoSide(c, i) === "right" ? "flip" : ""}`}>
                  {photos.length > 0 && <StoryPhotos photos={photos} title={c.title || c.when} />}
                  <div className="story-text">
                    {(c.when || c.title || c.subtitle) && (
                      <div className="story-head">
                        {c.when && <p className="story-when"><span>{c.when}</span></p>}
                        {c.title && <h3 className="story-title">{c.title}</h3>}
                        {c.subtitle && <p className="story-sub">{c.subtitle}</p>}
                      </div>
                    )}
                    {paras.length > 0 && (
                      <div className="story-body">
                        {paras.map((p, k) => <p key={k}>{p}</p>)}
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
          {/* the plane flying down the dashed route, at the tip of the scroll fill */}
          <li className="story-plane" aria-hidden><svg viewBox="0 0 24 24"><path d={PLANE} /></svg></li>
        </ol>
      </div>
    </section>
  );
}
