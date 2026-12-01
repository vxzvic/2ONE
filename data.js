/* =========================================================
   2ONE · BSIS 2-1 — SITE CONTENT
   Edit this file to update the website. No coding needed:
   just change the text between the quotes.
   ========================================================= */

/* ---------- CLASS OFFICERS ----------
   photo: path to a portrait image (e.g. "assets/officers/santos-cosmic.jpg").
          Leave it as "" to show an initials avatar instead.         */
const OFFICERS = [
  { name: "Ellysa Joseine Satira",   role: "President",        photo: "assets/officers/satira-cosmic.jpg" },
  { name: "Arabella Greyzs Tucay",   role: "Vice President",   photo: "assets/officers/tucay.jpg" },
  { name: "Neariah Santos",          role: "Secretary",        photo: "assets/officers/santos-cosmic.jpg" },
  { name: "Roje Stephen Mordeno",    role: "Treasurer",        photo: "" },
  { name: "Ceriana Mae Chua",        role: "Auditor",          photo: "assets/officers/chua-cosmic.jpg" },
  { name: "Marjorie Del Valle",      role: "Peace Officer",    photo: "assets/officers/delvalle-uniform-2.jpg" },
  { name: "Micah Kristoffer Bajuyo", role: "PIO",              photo: "" },
  { name: "Victor Joseph Lacanienta",role: "Project Manager",  photo: "assets/officers/lacanienta.jpg" },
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
  { title: "SAD Final Defense 2026", date: "2026", tag: "Academics",
    caption: "Systems Analysis and Design final defense. Every 2ONE group presented, and every group defended.",
    images: [
      "assets/memories/sad-final-defense-2026/sad-1.jpg",
      "assets/memories/sad-final-defense-2026/sad-2.jpg",
      "assets/memories/sad-final-defense-2026/sad-3.jpg",
      "assets/memories/sad-final-defense-2026/sad-4.jpg",
      "assets/memories/sad-final-defense-2026/sad-5.jpg",
      "assets/memories/sad-final-defense-2026/sad-6.jpg",
      "assets/memories/sad-final-defense-2026/sad-7.jpg",
      "assets/memories/sad-final-defense-2026/sad-8.jpg",
      "assets/memories/sad-final-defense-2026/sad-9.jpg",
    ] },
  { title: "CCS Days 2026", date: "2026", tag: "Events",
    caption: "CCS-POPversary! 2ONE took the stage and danced our hearts out.",
    images: [
      "assets/memories/ccs-days-2026/ccs26-1.jpg",
      "assets/memories/ccs-days-2026/ccs26-2.jpg",
      "assets/memories/ccs-days-2026/ccs26-3.jpg",
      "assets/memories/ccs-days-2026/ccs26-4.jpg",
      { src: "assets/memories/ccs-days-2026/ccs-days-2026.mp4", poster: "assets/memories/ccs-days-2026/ccs-days-2026-poster.jpg" },
      { src: "assets/memories/ccs-days-2026/ccs-days-2026-2.mp4", poster: "assets/memories/ccs-days-2026/ccs-days-2026-2-poster.jpg" },
    ] },
  { title: "CCS Days Awarding 2026", date: "2026", tag: "Awards",
    caption: "Medals, certificates, and big smiles. 2ONE brought home recognition at CCS Days.",
    images: [
      "assets/memories/ccs-days-awarding-2026/ccs-awarding-1.jpg",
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
  { title: "Finals Arnis Performance", date: "December 2025", tag: "PATHFIT",
    caption: "Sticks up, 2ONE! Our PATHFIT finals Arnis performance.",
    images: [
      "assets/memories/arnis/arnis-1.jpg",
      "assets/memories/arnis/arnis-2.jpg",
      "assets/memories/arnis/arnis-3.jpg",
      "assets/memories/arnis/arnis-4.jpg",
    ] },
];

/* ---------- ACCOMPLISHMENTS ----------
   icon: any emoji or symbol                                         */
const ACCOMPLISHMENTS = [
  { date: "2026", icon: "🪐", title: "2ONE Is Born",
    desc: "BSIS 2-1 officially became 2ONE, with a brand-new cosmic identity." },
  { date: "2026", icon: "⭐", title: "New Set of Class Officers Elected",
    desc: "Nine officers were elected to lead BSIS 2-1 for A.Y. 2026–2027." },
  { date: "CCS Days 2026", icon: "🏆", title: "1st Place · Attire and Lightstick Competition",
    desc: "Arabella Greyzs Tucay brought home 1st place in the Attire and Lightstick Competition at CCS Days 2026." },
  { date: "2026", icon: "🎓", title: "All SAD Groups Defended",
    desc: "Every Systems Analysis and Design (SAD) group in the section successfully defended their project." },
];

/* ---------- GRADUATION COUNTDOWN ----------
   The countdown in the Events section counts down to this moment.
   date: "YYYY-MM-DD", time: "HH:MM" (24-hour, Philippine time)
   Update it once the official graduation date is announced.          */
const GRADUATION = {
  title: "2ONE Graduation · Class of 2029",
  date: "2029-06-30",
  time: "08:00",
};

/* ---------- EVENTS ----------
   Event cards shown under the countdown. Leave the list empty to show none.
   Example: { date: "2027-03-15", title: "Project Showcase", place: "Campus", desc: "..." } */
const EVENTS = [];
