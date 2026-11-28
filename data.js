/* =========================================================
   2ONE · BSIS 2-1 — SITE CONTENT
   Edit this file to update the website. No coding needed:
   just change the text between the quotes.
   ========================================================= */

/* ---------- CLASS OFFICERS ----------
   photo: path to a portrait image (e.g. "assets/officers/santos.jpg").
          Leave it as "" to show an initials avatar instead.         */
const OFFICERS = [
  { name: "Ellysa Joseine Satira",   role: "President",        photo: "assets/officers/satira.jpg" },
  { name: "Arabella Greyzs Tucay",   role: "Vice President",   photo: "assets/officers/tucay.jpg" },
  { name: "Neariah Santos",          role: "Secretary",        photo: "" },
  { name: "Roje Stephen Mordeno",    role: "Treasurer",        photo: "" },
  { name: "Ceriana Mae Chua",        role: "Auditor",          photo: "" },
  { name: "Marjorie Del Valle",      role: "Peace Officer",    photo: "" },
  { name: "Micah Bajuyo",            role: "PIO",              photo: "" },
  { name: "Victor Joseph Lacanienta",role: "Project Manager",  photo: "" },
  { name: "Jamilla Kassandra Cruz",  role: "Support Officer",  photo: "" },
];

/* ---------- MEMORIES ----------
   image:  path to a photo in assets/memories/ (leave "" for a placeholder)
   images: OR a list of photos — the first is the card cover, and clicking
           the card opens all of them in a swipeable gallery.
           Videos (.mp4) can go in the list too; add a poster image for them
           with  { src: "video.mp4", poster: "frame.jpg" }
   tag:    used for the filter buttons                                     */
const MEMORIES = [
  { title: "CCS Days 2026", date: "2026", tag: "Events",
    caption: "CCS-POPversary! 2ONE took the stage and danced our hearts out.",
    images: [
      "assets/memories/ccs-days-2026/ccs26-1.jpg",
      "assets/memories/ccs-days-2026/ccs26-2.jpg",
      "assets/memories/ccs-days-2026/ccs26-3.jpg",
      "assets/memories/ccs-days-2026/ccs26-4.jpg",
      { src: "assets/memories/ccs-days-2026/ccs-days-2026.mp4", poster: "assets/memories/ccs-days-2026/ccs-days-2026-poster.jpg" },
    ] },
  { title: "Sem 1 Final Exam Season", date: "1st Sem 2026", tag: "Academics",
    caption: "We survived finals, together. One last class photo before the break.",
    images: [
      "assets/memories/sem1-final-exams/fe-1.jpg",
    ] },
  { title: "Clearance Season · 1st Sem 2026", date: "1st Sem 2026", tag: "Classroom",
    caption: "Brooms up! Leaving the lab spotless before signing off the semester.",
    images: [
      "assets/memories/clearance-1st-sem-2026/cl-1.jpg",
      "assets/memories/clearance-1st-sem-2026/cl-2.jpg",
      "assets/memories/clearance-1st-sem-2026/cl-3.jpg",
      "assets/memories/clearance-1st-sem-2026/cl-4.jpg",
      "assets/memories/clearance-1st-sem-2026/cl-5.jpg",
    ] },
  { title: "Year End Party 2026", date: "2026", tag: "Bonding",
    caption: "Good vibes under the sun to close out the year.",
    images: [
      "assets/memories/year-end-party-2026/yep-1.jpg",
    ] },
  { title: "URS Foundation Day 2026", date: "2026", tag: "Events",
    caption: "Rain or shine, 2ONE shows up. Celebrating URS Foundation Day together.",
    images: [
      "assets/memories/foundation-day-2026/fd-1.jpg",
      "assets/memories/foundation-day-2026/fd-2.jpg",
      "assets/memories/foundation-day-2026/fd-3.jpg",
      "assets/memories/foundation-day-2026/fd-4.jpg",
    ] },
  { title: "CCS Days Awarding 2025", date: "2025", tag: "Awards",
    caption: "Medals, certificates, and big smiles. 2ONE brought home recognition at CCS Days.",
    images: [
      "assets/memories/ccs-days-awarding-2025/ccs-1.jpg",
    ] },
  { title: "Finals Arnis Performance", date: "December 2025", tag: "PATHFIT",
    caption: "Sticks up, 2ONE! Our PATHFIT finals Arnis performance.",
    images: [
      "assets/memories/arnis/arnis-1.jpg",
      "assets/memories/arnis/arnis-2.jpg",
      "assets/memories/arnis/arnis-3.jpg",
      "assets/memories/arnis/arnis-4.jpg",
    ] },
  { title: "First Day of 2nd Year",  date: "August 2025",   tag: "Classroom", image: "", caption: "New semester, same orbit." },
  { title: "Officers Election",      date: "2025",          tag: "Classroom", image: "", caption: "The night the guiding stars were chosen." },
  { title: "Group Project Grind",    date: "2025",          tag: "Academics", image: "", caption: "Late nights, many commits, zero regrets." },
  { title: "Section Bonding",        date: "2025",          tag: "Bonding",   image: "", caption: "Laughs that echoed across the galaxy." },
  { title: "Intramurals",            date: "2025",          tag: "Events",    image: "", caption: "One section, one cheer." },
  { title: "Christmas Party",        date: "December 2025", tag: "Events",    image: "", caption: "Exchanging gifts under the stars." },
];

/* ---------- ACCOMPLISHMENTS ----------
   icon: any emoji or symbol                                         */
const ACCOMPLISHMENTS = [
  { date: "2025", icon: "🪐", title: "2ONE Is Born",               desc: "BSIS 2-1 officially formed its identity as 2ONE with a brand-new cosmic look." },
  { date: "2025", icon: "⭐", title: "Class Officers Elected",     desc: "Nine officers were elected to lead the section for A.Y. 2025–2026." },
  { date: "TBA",  icon: "🏆", title: "Your Next Achievement",      desc: "Add competition wins, awards, dean's listers, and project milestones here." },
  { date: "TBA",  icon: "💡", title: "Capstone-Ready Systems",     desc: "Showcase the systems and projects the section builds this year." },
];

/* ---------- EVENTS ----------
   date: "YYYY-MM-DD". The nearest future event gets the countdown.  */
const EVENTS = [
  { date: "2026-12-18", title: "Section Christmas Party", place: "Classroom",   desc: "Exchange gifts, food, and good vibes." },
  { date: "2027-01-05", title: "Classes Resume",          place: "Campus",      desc: "Back to orbit for the new year." },
  { date: "2027-03-15", title: "Systems Project Showcase",place: "TBA",         desc: "Present our builds to the department." },
];
