import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { scriptPost } from "@/lib/appsScript";
import { getContent } from "@/lib/content";
import { WISHES_TAG } from "@/lib/wishes";
import { entourageEntries, guestByName, searchGuests } from "@/lib/guestList";
import { CONTENT_TAG } from "@/lib/content";
import { slotOf, statusOf } from "@/lib/entourage";
import { slugify } from "@/lib/wedding";

// Public RSVP search (search mode): GET /api/rsvp?q=<name>  →  { ok, matches: [{ name, pax }], suggestions: [...] }
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") ?? "";
  try {
    return NextResponse.json({ ok: true, ...(await searchGuests(q)) }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("RSVP search failed", e);
    return NextResponse.json({ ok: false, error: "We couldn’t search the guest list. Please try again." }, { status: 502 });
  }
}

const PHONE = /^\+?[0-9][0-9 ()\-.]{6,19}$/;

// Public RSVP endpoint — forwards to the Apps Script so its URL stays private.
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "Invalid RSVP." }, { status: 400 });
  const clip = (v: unknown, n: number) => String(v ?? "").slice(0, n);
  const bad = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });
  let name = clip(b.name, 120).trim();
  if (!name) return bad("Name and attendance are required.");

  // the Entourage: their place is already confirmed. Mark their invite approved (which also adds them to the RSVP
  // list), keep an optional message for the wishes wall, and send back their role and personal invitation link.
  const content = await getContent();
  const ent = entourageEntries(content).find((e) => slugify(e.name) === slugify(name));
  if (ent) {
    const to = slugify(ent.name);
    const invite = (content.invites ?? []).find((i) => slugify(i.name) === to);
    if (invite && statusOf(invite) !== "approved") {
      const r = await scriptPost("respond", { to, answer: "approved" });
      if (!r.ok) return bad("We couldn’t save your reply. Please try again.", 502);
    }
    const message = clip(b.message, 500).trim();
    if (message.length >= 3) {
      const r = await scriptPost("inviteMessage", { to, message });
      if (!r.ok) return bad("We couldn’t send your message. Please try again.", 502);
    }
    revalidateTag(CONTENT_TAG);
    revalidateTag(WISHES_TAG);
    return NextResponse.json({ ok: true, entourage: { name: ent.name, role: ent.role, link: ent.link } });
  }

  const attending = b.attending === "yes" ? "yes" : b.attending === "no" ? "no" : "";
  if (!attending) return bad("Name and attendance are required.");
  const phone = clip(b.phone, 30).trim();
  if ((attending === "yes" || phone) && !PHONE.test(phone)) return bad("Please enter a valid phone number.");
  if (clip(b.message, 1000).trim().length < 3) return bad("Please leave a message for the couple.");

  // search mode: only encoded names can reply, and never for more seats than reserved for them
  const { rsvp } = content;
  // an entourage member who declined their role still replies through their personal invitation link
  if ((content.invites ?? []).some((i) => slugify(i.name) === slugify(name) && slotOf(i.role, content.customRoles))) {
    return bad("You’re part of our Entourage! Please reply through the personal invitation link we sent you.", 403);
  }
  let maxPax = Math.max(1, Math.min(10, Number(rsvp.maxGuests) || 1));
  if (rsvp.mode === "search") {
    const entry = await guestByName(name);
    if (!entry) return bad("We couldn’t find your name on the guest list. Please search again or message the couple.", 404);
    if (entry.confirmed) return bad("You’ve already confirmed your attendance. Thank you! Message the couple if you need to change it.", 409);
    name = entry.name;
    maxPax = entry.pax;
  }

  const res = await scriptPost("rsvp", {
    name, attending, phone,
    guests: attending === "yes" ? Math.max(1, Math.min(maxPax, Number(b.guests) || 1)) : 0,
    message: clip(b.message, 1000),
    guestLink: clip(b.guestLink, 80),
    submittedAt: new Date().toISOString(),
  });
  if (res.ok) revalidateTag(WISHES_TAG); // new message shows on the wishes wall right away
  return NextResponse.json({ ok: res.ok, error: res.ok ? undefined : "Could not save your RSVP." }, { status: res.ok ? 200 : 502 });
}
