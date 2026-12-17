import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // "Passport to Marriage": the couple's lettering reads "Wilson and Ann Charisse": the site shows the groom first.
  groom: "Wilson",
  bride: "Ann Charisse",
  groomFull: "Wilson Garcia Ferrer",
  brideFull: "Ann Charisse Victorio Bangsal",
  monogram: ["W", "A"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // shape-only PNG used as a CSS mask (made from monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from coupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // white lettering for the dark loading screen and the hero photo (made from coupleName.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "", // the couple's wedding hashtag ("" hides it)
  // the printed passport's data page (components/Invitation.tsx)
  passport: {
    title: "Passport to Marriage",
    photo: "/images/details/passport.webp", // the couple's passport photo (made from details/passport.png)
    number: "W&A 01-05-27",
    type: "Marriage",
    arrival: "1:30 PM",
    verse: "“I hold you in my heart, for we have shared God’s blessings.”",
    verseRef: "Philippians 1:7",
  },

  // ISO date with Philippine timezone offset (+08:00) — guests arrive at 1:30 PM, reception to follow
  dateISO: "2027-01-05T13:30:00+08:00",
  dateLabel: "January 5, 2027",
  endISO: "2027-01-05T20:00:00+08:00", // after the reception (for search engines' event listing)

  meta: {
    title: "Wilson & Ann Charisse · January 5, 2027 · Passport to Marriage",
    description: "In God’s perfect plan, Wilson & Ann Charisse would love to celebrate their wedding with you on Tuesday, January 5, 2027 — 1:30 PM at Our Lady of Purification Parish Church, Binmaley, Pangasinan, with the reception to follow at Golden Rays View Hotel – B&T Seafoods Restaurant, Lingayen, Pangasinan. Open your passport and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (og/link-preview.jpg)
    image: "/og/wedding-preview.jpg", // 1200×630 JPEG made from og/newLinkPreview.png (a new name, so apps fetch it fresh)
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/The%20One%20-%20Kodaline%20(Acoustic%20Piano,%20Strings%20Cover)%20Duet%20by%20Matt%20Johnson%20and%20John%20Adams.mp3",

  // Ceremony at the parish church, reception at the hotel (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "Our Lady of Purification Parish Church",
    address: "Binmaley, Pangasinan",
    time: "1:30 PM",
    image: "ceremony",
    images: ["/images/details/ceremony.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Our+Lady+of+Purification+Parish+Church+Binmaley+Pangasinan",
  },
  reception: {
    label: "Reception",
    name: "Golden Rays View Hotel – B&T Seafoods Restaurant",
    address: "Lingayen, Pangasinan",
    time: "To follow",
    image: "reception",
    images: ["/images/details/reception.webp"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Golden+Rays+View+Hotel+Lingayen+Pangasinan",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // "" hides the section — paste the couple's film link in the dashboard
    thumbnail: "/images/landscape/couples%20(7).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: year, title, subtitle, story and its photos. Edit in the dashboard.
  loveStory: {
    eyebrow: "2017 — 2027",
    title: "Our Love Story",
    intro: "From a simple hello to a lifetime of forever.",
    chapters: [
      {
        "when": "2017",
        "title": "Where It All Began",
        "subtitle": "One little “Hi” that changed everything",
        "text": "It all started with a simple “Hi” on Messenger. Little did we know that one small message would become the beginning of something beautiful. Soon came our first meeting, the first visit to each other's home, and our first local trip together. What seemed like an ordinary beginning slowly turned into a love story neither of us knew would last a lifetime.",
        "image": "/loveStory/2017%20First%20house%20visit%20before%20bday%20%282%29.jpg",
        "images": [
          "/loveStory/2017%20First%20local%20travel%20in%20tagaytay%20%283%29.jpg"
        ]
      },
      {
        "when": "2018",
        "title": "Making Memories Together",
        "subtitle": "Baguio, Manila, Cavite — and every road in between",
        "text": "Our story continued with more adventures and unforgettable memories. From the beautiful city of Baguio to the busy streets of Manila and Cavite, we explored museums, tourist attractions, and new places with colleagues and friends. Every journey brought new experiences, laughter, and moments that made us fall even deeper in love.",
        "image": "/loveStory/2018%20celebrating%20wils%20bday%20in%20baguio%20%281%29.jpg",
        "images": [
          "/loveStory/2018%20wils%20bday%20%282%29.jpg",
          "/loveStory/2018%20Patungan%20Beach%20Cavite%20%283%29.jpg",
          "/loveStory/2018%20Patungan%20Beach%20%284%29.jpg",
          "/loveStory/2018%20Musem%20%285%29.jpg"
        ]
      },
      {
        "when": "2019",
        "title": "Dreams and Distance",
        "subtitle": "A wedding that made us dream, a flight that tested us",
        "text": "This was the year we attended Ann's cousin's wedding, a celebration that inspired us to start dreaming and planning for our own someday. But life had another chapter waiting for us. Ann moved to Dubai, and what once was a love shared side by side became a long-distance relationship. Suddenly, loving each other meant learning how to be strong even when miles stood between us.",
        "image": "/loveStory/2019%20Ann%20Cousins%20Wedding%20%281%29.jpg",
        "images": [
          "/loveStory/2019%20Ann%20Cousins%20wedding%20%282%29.jpg",
          "/loveStory/2019%20outing%20%283%29.jpg",
          "/loveStory/2019%20%284%29.jpg"
        ]
      },
      {
        "when": "2020",
        "title": "Love Across the Miles",
        "subtitle": "Four hours apart, one heart on every call",
        "text": "Distance became our greatest challenge, but video calls became our little window to each other's world. With a four-hour time difference, we learned to treasure every call, every message, and every moment we could spend together, even through a screen. It wasn't easy, but we held on, believing that distance could never measure the depth of our love.",
        "image": "/loveStory/2020%20LDR%20thru%20vcall.jpg",
        "images": []
      },
      {
        "when": "2021",
        "title": "A Chapter We Never Expected",
        "subtitle": "Even apart, the memories stayed",
        "text": "Not every love story follows a perfect path. Misunderstandings and challenges involving family and relatives eventually led us to part ways. It was a difficult chapter, one that taught us that love can be tested in ways we never imagined. Though our paths separated, the memories we shared remained part of our story.",
        "image": "",
        "images": []
      },
      {
        "when": "2023",
        "title": "A Reunion Worth Waiting For",
        "subtitle": "A long-awaited welcome home at NAIA",
        "text": "After years apart, a long-awaited homecoming finally came. Ann returned to the Philippines, and this time, we were reunited. Being there to welcome her at NAIA made the moment even more special. It was more than just a homecoming; it was a reminder that some moments and connections are simply too meaningful to forget.",
        "image": "/loveStory/2023.jpg",
        "images": []
      },
      {
        "when": "2025",
        "title": "A Promise for Forever",
        "subtitle": "The day “someday” became a promise",
        "text": "The second homecoming brought a new beginning and an even bigger milestone. Our engagement marked the start of turning the dreams we once shared into a promise for the future. What was once a conversation about someday getting married was finally becoming real. This time, we weren't just dreaming of forever; we were preparing to build it together.",
        "image": "/loveStory/2025%20engagement%20%281%29.jpg",
        "images": [
          "/loveStory/2025%20outing%20%20%282%29.jpg"
        ]
      },
      {
        "when": "2026",
        "title": "Preparing for Our Forever",
        "subtitle": "Every detail, decided together",
        "text": "On Ann's third homecoming from Dubai, another beautiful chapter began. This time, we welcomed not just another reunion, but the exciting journey of planning and preparing for our wedding. From imagining the details to making decisions together, every step brought us closer to the day we would finally say our vows.",
        "image": "",
        "images": []
      },
      {
        "when": "2027",
        "title": "The Beginning of Forever",
        "subtitle": "From one “Hi” to “I do”",
        "text": "And now, after years of memories, adventures, distance, challenges, reunions, and promises, our story brings us to this beautiful moment.\n\nFrom one simple “Hi” in 2017 to a lifetime commitment in 2027, we have learned that love is not always about having an easy journey. It is about choosing each other, growing together, and believing that every chapter has a purpose.\n\nToday, we invite you to be part of the next chapter of our story as we begin our greatest adventure yet:\nA lifetime of love, togetherness, and forever.\n\nWith love,\nWilson & Ann Charisse\nJanuary 5, 2027",
        "image": "",
        "images": []
      }
    ] as StoryChapter[], // edit in the dashboard (Love Story); empty = section hidden
  },

  // Order of the day (edit times in the dashboard)
  schedule: [
    { time: "1:30 PM", label: "Time of Arrival", place: "Our Lady of Purification Parish Church, Binmaley", note: "Kindly be seated before the ceremony begins" },
    { time: "To follow", label: "Wedding Ceremony", place: "Our Lady of Purification Parish Church, Binmaley" },
    { time: "To follow", label: "Reception", place: "Golden Rays View Hotel – B&T Seafoods Restaurant, Lingayen", icon: "program" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro: "Travelling from afar to celebrate with us? Here are a few places near Binmaley and Lingayen that we happily recommend.",
    note: "Rooms may fill up around our wedding date, so we suggest booking early.",
    hotels: [] as Hotel[], // add hotels in the dashboard (Where to Stay); empty = section hidden
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Pangasinan",
    intro: "Staying a little longer? Here are a few places we love near the church and the reception.",
    spots: [] as Spot[],
  },

  // Guest attire: no colour coding for this wedding (components/DressCode.tsx shows the printed attire guide)
  motif: [] as { name: string; hex: string }[],

  dressCode: {
    subtitle: "Principal Sponsors & Guests", // under the title; "" = none
    guideImage: "", // attire illustration under the banner; "" = none
    showGuide: false,
    kind: "", // heading above the color circles; "" = none
    showMotif: false, // no color coding
    intro: "",
    showGroups: true,
    groups: [
      {
        title: "Principal Sponsors",
        gentlemen: "Traditional Barong with Black Slacks",
        ladies: "Filipiniana",
        colors: [],
        note: "",
        image: "",
        hidden: false,
      },
      {
        title: "Guests",
        gentlemen: "Semi Formal or Casual",
        ladies: "Semi Formal or Casual",
        colors: [],
        note: "No color coding",
        image: "",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and cheered us on — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [
    { label: "To Carry Our Symbol of Love", ask: "To Carry Our Symbol of Love" },
    { label: "To Carry Our Symbol of Faith", ask: "To Carry Our Symbol of Faith" },
    { label: "To Carry Our Symbol of Treasure", ask: "To Carry Our Symbol of Treasure" },
  ] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "Ferrer – Bangsal Nuptials",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: Gentlemen (left) and Ladies (right) alternate so each
  // printed row stays side by side. Order = the printed entourage.
  invites: [
    { name: "Mr. Wilfredo Lavarias Ferrer (+)", nickname: "", role: "Parent of the Groom", status: "approved" },
    { name: "Mrs. Rosario Garcia Vinluan", nickname: "", role: "Parent of the Groom", status: "approved" },
    { name: "Mr. Leonardo Ynzon Bangsal", nickname: "", role: "Parent of the Bride", status: "approved" },
    { name: "Mrs. Margarita Victorio Bangsal", nickname: "", role: "Parent of the Bride", status: "approved" },
    { name: "Mr. Hirdesh Kumar Gupta", nickname: "", role: "Ninong", status: "approved" },
    { name: "Brgy. Capt. Marietta C. Velasco", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Roderick F. Talon", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Shirley M. Bangsal", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Oscar M. Cifra", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Ma. Leonora Teresa A. Martinez", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Egberto Dalmacio", nickname: "", role: "Ninong", status: "approved" },
    { name: "Ms. Helen Zamora", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Fructuoso S. Bravo, Jr.", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Myma Erto", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Jesus Christopher F. Sison", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Lourdes Z. Cruz", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Bobet R. Yanes", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Rhodora A. Yanes", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Diosdado A. Aficial", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Jamaica R. Buraga", nickname: "", role: "Ninang", status: "approved" },
    { name: "Mr. Rolando N. Garcia", nickname: "", role: "Ninong", status: "approved" },
    { name: "Mrs. Nelia B. Caramat", nickname: "", role: "Ninang", status: "approved" },
    { name: "Celso C. Banlaoi", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Dalhia N. Dalogdog", nickname: "", role: "Candle Sponsor", status: "approved" },
    { name: "Erwin V. Perez", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Juvyl A. Soriano", nickname: "", role: "Veil Sponsor", status: "approved" },
    { name: "Cyril M. Victorio", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Aliza Mae D. Julian", nickname: "", role: "Cord Sponsor", status: "approved" },
    { name: "Julio B. Fernandez, Jr.", nickname: "", role: "Best Man", status: "approved" },
    { name: "Cristy V. Saludes", nickname: "", role: "Maid of Honor", status: "approved" },
    { name: "Calvin James B. Salvador", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Jefferson F. Abulencia", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Rovenson G. Vinluan", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Andrei Matteo D. Bangsal", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Bryan F. Abulencia", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Joshua Caleb B. Salvador", nickname: "", role: "Groomsman", status: "approved" },
    { name: "Abegail A. Soriano", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Clarence F. Bangsal", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Athena Nicole V. Soriano", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Roxanne Mae G. Vinluan", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Ruth F. Bangsal", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Fave Angiela A. Victorio", nickname: "", role: "Bridesmaid", status: "approved" },
    { name: "Ris Ian S. Bangsal", nickname: "", role: "To Carry Our Symbol of Love", status: "approved" },
    { name: "Xakeuz Isaiah D. Coquia", nickname: "", role: "To Carry Our Symbol of Faith", status: "approved" },
    { name: "Rhoronoa Xavier B. Fuaso", nickname: "", role: "To Carry Our Symbol of Treasure", status: "approved" },
    { name: "Audrie Margarette D. Bangsal", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Aliya Faith A. Barbero", nickname: "", role: "Flower Girl", status: "approved" },
    { name: "Aviana C. Mararac", nickname: "", role: "Flower Girl", status: "approved" },
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  invitation:
    "By the grace of God and with the blessing of our families, we warmly request the honor of your presence to rejoice and celebrate with us as we place our love and future in His hands.",

  rsvp: {
    deadline: "", // "on or before …" — set the date in the dashboard ("" hides the line)
    // "A note on guests"
    message:
      "We have reserved a seat for you. Kindly let us know whether you can join us through this website, or send us a message on FB Messenger: Wils Garcia Ferrer / Ann Charisse.",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Wedding Reminders" (the reminders section): a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "Reminders",
    intro: "A few gentle notes, so that all of us may simply be present and enjoy the day together.",
    photos: [
      "/images/portrait/couples%20(5).webp", "/images/portrait/couples%20(7).webp", "/images/portrait/couples%20(3).webp",
    ] as string[],
    items: [
      { title: "Be On Time", text: "Time of arrival is 1:30 PM at Our Lady of Purification Parish Church, Binmaley, Pangasinan. Kindly arrive early so we may begin together, unhurried." },
      { title: "Finish the Event", text: "Please stay with us until the very end of the celebration at Golden Rays View Hotel – B&T Seafoods Restaurant, Lingayen. Every moment is sweeter with you there." },
      { title: "Enjoy and Have Fun", text: "Laugh, dance and celebrate with us — your joy is part of our story." },
      { title: "Attire", text: "Principal Sponsors: gentlemen in Traditional Barong with Black Slacks, ladies in Filipiniana. Guests: semi formal or casual — no color coding." },
      { title: "Gift Guide", text: "Your presence at our wedding is the greatest gift we could ask for. However, if you would like to bless us with a gift, a monetary contribution towards our future together would be sincerely appreciated in place of traditional presents." },
      { title: "RSVP", text: "Kindly let us know whether you can join us through this website, or send us a message on FB Messenger: Wils Garcia Ferrer / Ann Charisse." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for being part of our special day and for celebrating this beautiful milestone with us. Your presence and love mean so much to us and are truly the greatest gifts we could ask for.",
  },

  gifts: {
    intro:
      "Your presence at our wedding is the greatest gift we could ask for.\n\nHowever, if you would like to bless us with a gift, a monetary contribution towards our future together would be sincerely appreciated in place of traditional presents.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // account cards appear once one is added
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Scan to open our invitation, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: false, // share buttons, copy link, hashtag (turned off)
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    // the passport (invitation) opens the page right after the hero, then the date and the details
    order: ["letter", "invitation", ...DEFAULT_ORDER.filter((k) => k !== "letter" && k !== "invitation")] as string[],
    hidden: ["explore"] as string[], // Explore: no places listed for this wedding
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Passport to Marriage",
    hint: "Tap the passport to open",
    invited: "You are invited",
    to: "to the marriage of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "Reception to follow at", // the church is named above it on the card; the resort below
    showReception: true,
    cardClosing: "In God’s perfect plan",
    showHashtag: false,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "01 · 05 · 27"] as string[],
    bouquet: "/decoration/bottom-left.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/ceremony-d.webp" },
      reception: { d: "/images/reception-d.webp" },
      stay: { m: "/images/portrait/couples%20(6).webp", d: "/images/landscape/couples%20(3).webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/card-d.webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(6).webp" },
      envRight: { m: "/images/portrait/couples%20(8).webp" },
      envCenter: { m: "/images/portrait/couples%20(1).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(3).webp",
      "/images/portrait/couples%20(8).webp",
      "/images/portrait/couples%20(1).webp",
    ] as string[],
    gallery: [
      "/images/g1-m.webp", "/images/g2-d.webp", "/images/g3-m.webp", "/images/g4-d.webp",
      "/images/g5-m.webp", "/images/g6-d.webp", "/images/g7-m.webp", "/images/g8-d.webp",
      "/images/g9-m.webp", "/images/g10-d.webp", "/images/g11-m.webp", "/images/g12-d.webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/portrait/couples%20(8).webp", d: "/images/landscape/couples%20(8).webp" },
      { m: "/images/portrait/couples%20(2).webp", d: "/images/landscape/couples%20(1).webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
/** A love story chapter: image is its first photo, images any more (shown as a stack of prints). Blank lines split text into paragraphs. */
export type StoryChapter = { when: string; title: string; subtitle?: string; text: string; image: string; images?: string[]; side?: "auto" | "left" | "right" };
/** Every photo of a chapter, first one first. */
export const chapterPhotos = (c: StoryChapter): string[] => [c.image, ...(c.images ?? [])].filter(Boolean);
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
/** An RSVP search result. Entourage members also carry their role ("our Ninong") and their personal invitation link. */
export type GuestEntry = { name: string; pax: number; role?: string; link?: string };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}

/** Titles before a name ("Mrs.", "Brgy. Capt.", "Atty."…) — skipped for the first name and the initials. */
const TITLE = /^(mr|mrs|ms|miss|mx|dr|dra|engr|atty|arch|hon|rev|fr|sr|sis|bro|ptr|pastor|brgy|kgd|kag|capt|col|gen|maj|lt|sgt|prof|sir|madam|ma'?am|mayor|gov|judge|the)\.?$/i;
export const nameParts = (name: string) => {
  const p = name.trim().split(/\s+/).filter(Boolean);
  let i = 0;
  // titles, then "Ma." (short for Maria, as in "Ma. Leonora"): greet by the name that follows
  while (i < p.length - 1 && (TITLE.test(p[i]) || /^ma\.$/i.test(p[i]))) i++;
  return p.slice(i);
};
/** The first name, without any title: "Mrs. Margarita Victorio Bangsal" → "Margarita". */
export const firstName = (name: string) => nameParts(name)[0] ?? name.trim();
