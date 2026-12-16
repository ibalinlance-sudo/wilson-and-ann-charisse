"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useWedding } from "./WeddingProvider";
import { findInvite, type GuestEntry, type RsvpMode } from "@/lib/wedding";
import Photo from "./Photo";
import Monogram from "./Monogram";
import { IconArrow } from "./Icons";
import { GuestFinder, GuestTicket, PaxPicker, firstName, initials } from "./RsvpFinder";
import { useVisualViewport } from "./useVisualViewport";
import { Stamp } from "./PassportIntro";
import { shortDate } from "./Invitation";

type Status = "idle" | "sending" | "done" | "error";
const MAX_MSG = 500;

/** Other sections can open the form with: window.dispatchEvent(new Event("open-rsvp")) */
export const openRsvp = () => window.dispatchEvent(new Event("open-rsvp"));

export default function Rsvp() {
  const wedding = useWedding();
  const { deadline, message, maxGuests } = wedding.rsvp;
  const mode: RsvpMode = wedding.rsvp.mode === "search" ? "search" : "input";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    const end = Date.parse(`${deadline} 23:59:59`);
    if (!Number.isNaN(end)) setDaysLeft(Math.max(-1, Math.floor((end - Date.now()) / 86400000)));
    const onOpen = () => setOpen(true);
    window.addEventListener("open-rsvp", onOpen);
    return () => window.removeEventListener("open-rsvp", onOpen);
  }, [deadline]);

  return (
    <section id="rsvp" className="rsvp">
      <div className="bg-photo kenburns"><Photo name="rsvp" alt="" /></div>
      <div className="shade" />
      <div className="rsvp-panel reveal">
        <Monogram />
        <p className="rsvp-script">Will you join us?</p>
        <h2 className="rsvp-title">RSVP</h2>
        {deadline.trim() && (
          <div className="rsvp-deadline">
            <span>Kindly reply on or before</span>
            <strong>{deadline}</strong>
            {daysLeft !== null && daysLeft >= 0 && <small>{daysLeft === 0 ? "Today is the last day" : `${daysLeft} day${daysLeft === 1 ? "" : "s"} left to respond`}</small>}
          </div>
        )}
        <p className="rsvp-text">{message}</p>
        <button className="rsvp-btn" onClick={() => setOpen(true)}>
          <span>Respond Now</span> <IconArrow />
        </button>
      </div>

      {mounted && open && createPortal(
        <RsvpModal deadline={deadline} maxGuests={maxGuests} mode={mode} onClose={() => setOpen(false)}
          defaultName={findInvite(wedding, new URLSearchParams(window.location.search).get("to"))?.name ?? ""} />,
        document.body
      )}
    </section>
  );
}

function RsvpModal({ deadline, maxGuests, mode, defaultName, onClose }: { deadline: string; maxGuests: number; mode: RsvpMode; defaultName: string; onClose: () => void }) {
  const search = mode === "search";
  const w = useWedding();
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState(search ? "" : defaultName);
  const [picked, setPicked] = useState<GuestEntry | null>(null);
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "">("");
  const [guests, setGuests] = useState(1);
  const [msg, setMsg] = useState("");
  // entourage & sponsors: their place is already confirmed; set from the search pick or from the server's reply
  const [ent, setEnt] = useState<{ role: string; link: string } | null>(null);
  const [err, setErr] = useState("");
  const first = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useVisualViewport();

  useEffect(() => {
    document.body.classList.add("locked");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    if (search || !defaultName) setTimeout(() => first.current?.focus({ preventScroll: true }), 350);
    return () => { document.body.classList.remove("locked"); window.removeEventListener("keydown", onKey); };
  }, [onClose, defaultName, search]);

  const seats = search ? picked?.pax ?? 1 : maxGuests;
  const pick = (g: GuestEntry | null) => {
    setPicked(g); setName(g?.name ?? ""); setGuests(g?.pax ?? 1); setAttending(""); setErr("");
    setEnt(g?.role ? { role: g.role, link: g.link ?? "" } : null);
    if (!g) setTimeout(() => first.current?.focus({ preventScroll: true }), 60);
  };
  const answer = (v: "yes" | "no") => {
    setAttending(v); setErr("");
    // bring the newly revealed details into view
    if (!search) setTimeout(() => body.current?.querySelector(".rm-reveal")?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 80);
    else body.current?.scrollTo({ top: 0 });
  };
  // search mode reveals one question at a time: find your name → will you attend? → the details
  const step = !search ? 0 : !picked ? 1 : ent ? 3 : !attending ? 2 : 3;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (search && !picked) return setErr("Please search for your name and select it.");
    // entourage (picked in the search): no attendance question — just their optional message
    if (ent && picked) {
      setErr(""); setStatus("sending");
      try {
        const res = await fetch("/api/rsvp", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: picked.name, message: msg.trim() }) });
        const data = await res.json().catch(() => ({ ok: false }));
        if (!res.ok || !data.ok) { setStatus("idle"); return setErr(data.error || "We couldn’t save your reply. Please try again."); }
        setAttending("yes"); setStatus("done");
        if (msg.trim()) window.dispatchEvent(new Event("wishes-refresh"));
      } catch (ex) { console.error(ex); setStatus("error"); }
      return;
    }
    if (!name.trim()) return setErr("Please enter your name.");
    if (!attending) return setErr("Please let us know if you can attend.");
    if ((attending === "yes" || phone.trim()) && !/^\+?[0-9][0-9 ()\-.]{6,19}$/.test(phone.trim())) return setErr("Please enter a valid phone number.");
    if (msg.trim().length < 3) return setErr("Please leave a short message for the couple.");
    setErr("");
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(), attending, guests: attending === "yes" ? guests : 0, phone: phone.trim(), message: msg.trim(),
          guestLink: new URLSearchParams(window.location.search).get("to") ?? "",
        }),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if ([400, 403, 404, 409].includes(res.status)) { setStatus("idle"); return setErr(data.error || "Please check your reply."); }
      if (!res.ok || !data.ok) throw new Error(data.error || `RSVP failed (${res.status})`);
      if (data.entourage) setEnt({ role: data.entourage.role, link: data.entourage.link });
      setStatus("done");
      if (msg.trim()) window.dispatchEvent(new Event("wishes-refresh"));
    } catch (ex) {
      console.error(ex);
      setStatus("error");
    }
  }

  const seeWishes = () => { onClose(); setTimeout(() => document.getElementById("wishes")?.scrollIntoView({ behavior: "smooth" }), 50); };

  const choices = (
    <fieldset className="rm-field">
      <legend className="rm-label">Will you attend?</legend>
      <div className={`rm-choices ${search ? "rm-choices-big" : ""}`}>
        {([["yes", "Joyfully accept", "I’ll be there"], ["no", "Regretfully decline", "I can’t make it"]] as const).map(([v, t, sub]) => (
          <button key={v} type="button" className={`rm-choice rm-choice-${v} ${attending === v ? "on" : ""}`} aria-pressed={attending === v} onClick={() => answer(v)}>
            {search ? (
              <>
                <span className="rm-choice-ico" aria-hidden>
                  {v === "yes"
                    ? <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
                    : <svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg>}
                </span>
                <span className="rm-choice-t">{t}</span>
                <small>{sub}</small>
              </>
            ) : (
              <>
                <span className="rm-radio" aria-hidden />
                <span>{t}</span>
              </>
            )}
          </button>
        ))}
      </div>
    </fieldset>
  );

  const details = (
    <>
      {attending === "yes" && seats > 1 && (
        <div className="rm-field rm-guests">
          <span className="rm-label">{search ? "How many of you are coming?" : "Guests"} <em>(including you, up to {seats})</em></span>
          <PaxPicker max={seats} value={Math.min(guests, seats)} onChange={setGuests} />
        </div>
      )}
      <label className="rm-field">
        <span className="rm-label">Phone number {attending === "no" && <em>(optional)</em>}</span>
        <input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value.slice(0, 20))} autoComplete="tel" placeholder="e.g. 0917 123 4567" />
      </label>
      <label className="rm-field">
        <span className="rm-label">{attending === "no" ? "A few words for the couple" : "A message for the couple"}</span>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, MAX_MSG))} rows={search ? 2 : 3} required
          placeholder={attending === "no" ? "Send your love and best wishes…" : "Share a blessing, a memory or a few kind words…"} />
        <small className="rm-hint rm-count"><span>Shared on our wishes wall</span><span>{msg.length}/{MAX_MSG}</span></small>
      </label>
    </>
  );

  return (
    <div className="rm" role="dialog" aria-modal="true" aria-labelledby="rm-title" onClick={onClose}>
      <div className={`rm-card ${search ? "rm-card-search" : ""} ${search && !picked && status !== "done" ? "rm-card-find" : ""} ${search && attending && status !== "done" ? "rm-card-details" : ""}`} onClick={(e) => e.stopPropagation()}>
        <span className="rm-frame" aria-hidden />
        <button className="rm-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        {status === "done" ? (
          <div className="rm-done">
            {/* the coral band of the boarding pass: seal, "RSVP confirmed", the thank-you */}
            <div className="rm-done-band">
              <div className="rm-seal"><Monogram /></div>
              <p className="rm-eyebrow">{ent ? "Entourage · confirmed" : attending === "yes" ? "RSVP confirmed" : "RSVP received"}</p>
              <h3 className="rm-title">Thank you{name ? `, ${firstName(name)}` : ""}!</h3>
              {/* stamped across the tear line */}
              <span className="rm-done-stamp" aria-hidden>
                <Stamp date={shortDate(w.dateISO)} mono={w.monogram.join(" · ")} word={attending === "yes" ? "CONFIRMED" : "RECEIVED"} wordSize={11.5} rim="✦ RSVP ✦ PASSPORT TO MARRIAGE" />
              </span>
            </div>
            <p className="rm-lead">
              {ent ? `You’re ${ent.role}! Your place in our entourage is already confirmed${msg.trim() ? ", and your message is on our wishes wall" : ""}. We’re so grateful to have you with us.`
                : attending === "yes"
                ? search ? `${guests === 1 ? "Your seat is" : `${guests} seats are`} confirmed. We can’t wait to celebrate with you.` : "Your seat is saved. We can’t wait to celebrate with you."
                : "You’ll be missed. Thank you for letting us know."}
            </p>
            {/* the boarding-pass details: date, time of arrival and seats */}
            {attending === "yes" && (
              <dl className="rm-done-pass">
                <div><dt>Date</dt><dd>{shortDate(w.dateISO)}</dd></div>
                <div><dt>Arrival</dt><dd>{w.passport.arrival}</dd></div>
                {ent ? <div><dt>Part</dt><dd>Entourage</dd></div> : <div><dt>{guests === 1 ? "Seat" : "Seats"}</dt><dd>{guests}</dd></div>}
              </dl>
            )}
            {ent?.link && <a className="rm-view" href={ent.link}>View your invitation →</a>}
            {msg.trim() && <button className="rm-link" onClick={seeWishes}>See your wish on our wall →</button>}
            <button className="rm-submit" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <header className="rm-head">
              <Monogram />
              <h3 id="rm-title" className="rm-title">Will you join us?</h3>
              <p className="rm-eyebrow">{deadline.trim() ? `Kindly reply on or before ${deadline}` : "Kindly RSVP"}</p>
              {search ? (
                <ol className="rm-steps" aria-label="Steps">
                  {["Find your name", "Your answer", "Details"].map((t, i) => (
                    <li key={t} className={step > i + 1 ? "done" : step === i + 1 ? "on" : ""} aria-current={step === i + 1 ? "step" : undefined}>
                      <span>{step > i + 1 ? "✓" : i + 1}</span><em>{t}</em>
                    </li>
                  ))}
                </ol>
              ) : (
                <span className="rm-sprig" aria-hidden>
                  <svg viewBox="0 0 64 12"><path d="M0 6h24M40 6h24" /><path d="M32 1c-3 2-4 4-4 5s1 3 4 5c3-2 4-4 4-5s-1-3-4-5z" /></svg>
                </span>
              )}
            </header>

            <div className="rm-body" ref={body}>
              {search ? (
                !picked ? <GuestFinder inputRef={first} onPick={pick} /> : (
                  <div className="rm-stage" key={picked.name}>
                    {ent ? (
                      <div className="rm-reveal">
                        {/* entourage & sponsors: already confirmed — tell them their part, offer their invitation */}
                        <div className="rm-ent">
                          {/* a faint "CONFIRMED" stamp in the corner: their place is already set */}
                          <span className="rm-ent-stamp" aria-hidden>
                            <Stamp date={shortDate(w.dateISO)} mono={w.monogram.join(" · ")} word="CONFIRMED" wordSize={11.5} rim="✦ ENTOURAGE ✦ PASSPORT TO MARRIAGE" />
                          </span>
                          <span className="rm-ent-seal" aria-hidden>{initials(picked.name)}</span>
                          <small>We found you</small>
                          <strong>Hello, {firstName(picked.name)}!</strong>
                          <span className="rm-ent-name">{picked.name}</span>
                          <span className="rm-ent-role">✦ You&rsquo;re {ent.role} ✦</span>
                          <p>Your place in our entourage is already confirmed &mdash; no need to answer. Leave us a few words below, or open your personal invitation.</p>
                          <div className="rm-ent-actions">
                            {ent.link && <a className="rm-ent-view" href={ent.link}>View your invitation</a>}
                            <button type="button" className="rm-ent-reset" onClick={() => pick(null)}>Not you?</button>
                          </div>
                        </div>
                        <label className="rm-field">
                          <span className="rm-label">A message for the couple <em>(optional)</em></span>
                          <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, MAX_MSG))} rows={3}
                            placeholder="Share a blessing, a memory or a few kind words…" />
                          <small className="rm-hint rm-count"><span>Shared on our wishes wall</span><span>{msg.length}/{MAX_MSG}</span></small>
                        </label>
                      </div>
                    ) : !attending ? (
                      <>
                        <GuestTicket guest={picked} onReset={() => pick(null)} />
                        {choices}
                      </>
                    ) : (
                      <div className="rm-reveal" key={attending}>
                        {/* answered: the place card and the two big buttons fold into one line */}
                        <div className={`rm-sum rm-sum-${attending}`}>
                          <span className="rm-sum-seal" aria-hidden>{initials(picked.name)}</span>
                          <div className="rm-sum-text">
                            <strong>{picked.name}</strong>
                            <small>{attending === "yes" ? "♥ Joyfully accepts" : "✉ Regretfully declines"}</small>
                          </div>
                          <button type="button" className="rm-sum-change" onClick={() => setAttending("")}>Change</button>
                        </div>
                        {details}
                      </div>
                    )}
                  </div>
                )
              ) : (
                <>
                  <label className="rm-field">
                    <span className="rm-label">Full name</span>
                    <input ref={first} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Juan Dela Cruz" maxLength={120} />
                  </label>
                  {choices}
                  {attending ? details : (
                    <label className="rm-field">
                      <span className="rm-label">A message for the couple</span>
                      <textarea value={msg} onChange={(e) => setMsg(e.target.value.slice(0, MAX_MSG))} rows={3} required placeholder="Share a blessing, a memory or a few kind words…" />
                      <small className="rm-hint rm-count"><span>Shared on our wishes wall</span><span>{msg.length}/{MAX_MSG}</span></small>
                    </label>
                  )}
                </>
              )}

              {err && <p className="rm-err" role="alert">{err}</p>}
              {status === "error" && <p className="rm-err" role="alert">Sorry, we couldn&apos;t send your RSVP. Please try again or message the couple directly.</p>}
            </div>

            {search && picked && !attending && !ent && (
              <footer className="rm-foot rm-foot-hint" aria-hidden>
                <span className="rm-sprig">
                  <svg viewBox="0 0 64 12"><path d="M0 6h24M40 6h24" /><path d="M32 1c-3 2-4 4-4 5s1 3 4 5c3-2 4-4 4-5s-1-3-4-5z" /></svg>
                </span>
                <small>Tap your answer to continue</small>
              </footer>
            )}
            {(!search || attending || ent) && (
              <footer className="rm-foot">
                <button className="rm-submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : ent ? (msg.trim() ? "Send my message" : "Done") : !search ? "Send RSVP" : attending === "yes" ? (guests > 1 ? `Confirm ${guests} seats` : "Confirm my seat") : "Send my regrets"}
                </button>
              </footer>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
