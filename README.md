<div align="center">

<img src="assets/logo.png" alt="2ONE" width="420" />

### BSIS 2-1 · The Official Section Website

*One section. One orbit. Infinite possibilities.* ✦

[![Live site](https://img.shields.io/badge/✦_visit_the_site-vxzvic.github.io%2F2ONE-8b45ff?style=for-the-badge&labelColor=160a33)](https://vxzvic.github.io/2ONE/)

![A.Y. 2026–2027](https://img.shields.io/badge/A.Y.-2026–2027-a46bff?style=flat-square&labelColor=160a33)
![Class of 2029](https://img.shields.io/badge/Class_of-2029-d6b8ff?style=flat-square&labelColor=160a33)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No build step](https://img.shields.io/badge/build_step-none-6b5cff?style=flat-square&labelColor=160a33)

<br />

<img src="docs/preview.gif" alt="The 2ONE website scrolling on a laptop and a phone" width="384" />

</div>

---

## 🪐 About

**2ONE** is BSIS 2-1, a section of future systems thinkers, builders, and dreamers. This site collects our class officers, memories, accomplishments, and the countdown to graduation in one place, styled in our purple cosmic theme.

## 📸 Preview

<table>
  <tr>
    <td align="center" width="62%"><b>Desktop</b></td>
    <td align="center" colspan="2"><b>Mobile</b></td>
  </tr>
  <tr>
    <td><img src="docs/desktop.jpg" alt="Desktop home page" /></td>
    <td><img src="docs/mobile-home.jpg" alt="Mobile home page" /></td>
    <td><img src="docs/mobile-officers.jpg" alt="Mobile class officers carousel" /></td>
  </tr>
</table>

## ✨ Features

| | Section | What's inside |
|:-:|---|---|
| 🌌 | **Home** | Animated starfield with shooting stars and the 2ONE logo inside a glowing orbit |
| 👩‍🚀 | **Class Officers** | Officer cards with orbit-ringed portraits. Click one to see the officer's poster and responsibilities. On phones they become a swipeable carousel that advances on its own |
| 📷 | **Memories** | Filterable photo and video gallery. Each card opens a lightbox you can swipe through |
| 🏆 | **Accomplishments** | A glowing timeline of the section's milestones |
| 🎓 | **Graduation Countdown** | Live countdown to our 2029 graduation, down to the second |
| 💌 | **Freedom Wall** | Leave a message for the section |

It also works on any screen size, from small phones to wide desktops, respects the "reduce motion" setting, and works with a keyboard (arrow keys and Esc in the gallery).

## 👩‍🚀 Class Officers · A.Y. 2026–2027

| Role | Officer |
|---|---|
| President | Ellysa Joseine Satira |
| Vice President | Arabella Greyzs Tucay |
| Secretary | Neariah Santos |
| Treasurer | Roje Stephen Mordeno |
| Auditor | Ceriana Mae Chua |
| Peace Officer | Marjorie Del Valle |
| PIO | Micah Kristoffer Bajuyo |
| Project Manager | Victor Joseph Lacanienta |
| Support Officer | Jamilla Kassandra Cruz |

## 🏆 Hall of Stars

- 🪐 **2ONE Is Born** (2026)
- ⭐ **New Set of Class Officers Elected** (2026)
- 🏆 **1st Place, Attire and Lightstick Competition** (CCS Days 2026), won by Arabella Greyzs Tucay
- 🎓 **All SAD (Systems Analysis and Design) Groups Defended** (2026)

## 🗂️ Project Structure

```
2ONE/
├── index.html          page layout and sections
├── styles.css          purple cosmic theme, animations, responsive layout
├── script.js           starfield, carousel, gallery, countdown, freedom wall
├── data.js             ✦ ALL the content lives here ✦
├── assets/
│   ├── logo.png, bg-cosmic.webp
│   ├── officers/       officer portraits
│   └── memories/       one folder of photos and videos per memory
└── docs/               images used in this README
```

## 🛠️ Updating the Site

You never need to touch the HTML. Everything on the page comes from **`data.js`**. Edit it on GitHub (open the file, then click ✏️), commit, and the live site updates in about a minute.

<details>
<summary><b>👩‍🚀 Add an officer photo</b></summary>

1. Upload a portrait to `assets/officers/` (square or 4:5, face near the top).
2. Set the officer's `photo` in `OFFICERS`:

```js
{ name: "Neariah Santos", role: "Secretary",
  photo: "assets/officers/santos.jpg",                // round portrait on the card
  poster: "assets/officers/posters/santos.jpg",       // shown when the card is clicked
  duties: ["Records the minutes of every class meeting", "..."] },
```

If `photo` is left as `""`, the card shows the officer's initials instead. If `poster` is `""`, the pop-up uses the photo.
</details>

<details>
<summary><b>📷 Add a memory (photos and videos)</b></summary>

1. Create a folder in `assets/memories/` and upload the files.
2. Add an entry at the top of `MEMORIES` (the list is shown in order, newest first):

```js
{ title: "Intramurals 2027", date: "2027", tag: "Events",
  caption: "One section, one cheer.",
  images: [
    "assets/memories/intramurals-2027/photo-1.jpg",   // first image = card cover
    "assets/memories/intramurals-2027/photo-2.jpg",
    { src: "assets/memories/intramurals-2027/cheer.mp4",
      poster: "assets/memories/intramurals-2027/cheer-poster.jpg" },  // videos work too
  ] },
```

The `tag` creates the filter buttons automatically. Keep photos around 1600px wide so the page loads fast on mobile data.
</details>

<details>
<summary><b>🏆 Add an accomplishment</b></summary>

```js
{ date: "2027", icon: "🥇", title: "Champion, Intramurals Cheerdance",
  desc: "2ONE took home the title at Intramurals 2027." },
```
</details>

<details>
<summary><b>🎓 Set the graduation date</b></summary>

The countdown currently targets a placeholder date. Update it once the official date is announced:

```js
const GRADUATION = {
  title: "2ONE Graduation · Class of 2029",
  date: "2029-06-30",   // YYYY-MM-DD
  time: "08:00",        // 24-hour, Philippine time
};
```

When the date passes, the countdown turns into a congratulations message.
</details>

<details>
<summary><b>📅 Add event cards</b></summary>

Event cards appear under the countdown. The list is empty for now:

```js
const EVENTS = [
  { date: "2027-03-15", title: "Project Showcase", place: "Campus", desc: "Present our builds." },
];
```
</details>

## 💻 Running Locally

There's nothing to install. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## 🚀 Deployment

Hosted on **GitHub Pages** from the `main` branch. Every push to `main` goes live automatically at **[vxzvic.github.io/2ONE](https://vxzvic.github.io/2ONE/)**.

## 📝 Notes

- **Freedom Wall** messages are saved in each visitor's own browser (localStorage), so visitors don't see each other's messages. Sharing them would need a backend such as Firebase or Supabase.
- Photos are resized and stripped of hidden metadata (like GPS location) before upload. Please do the same for new photos.

---

<div align="center">

Made with 💜 by **2ONE · BSIS 2-1**

*University of Rizal System · College of Computer Studies*

✦ &nbsp; Class of 2029 &nbsp; ✦

</div>
