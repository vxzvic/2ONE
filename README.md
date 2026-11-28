# 2ONE · BSIS 2-1 Website

Open `index.html` in any browser to view the site. It needs no build step and no server.

## Updating content
All text lives in **`data.js`**:
- **OFFICERS**: put a portrait in `assets/officers/` and set `photo: "assets/officers/name.jpg"`. Use a square or 4:5 image with the face near the top. An officer with an empty photo shows their initials.
- **MEMORIES**: put photos in `assets/memories/` and set `image`. The `tag` value creates the filter buttons.
- **ACCOMPLISHMENTS** and **EVENTS**: add, edit or remove entries. Leave EVENTS empty to show no event cards.
- **GRADUATION**: the date and time the countdown counts down to. Update it once the official date is announced.

## Freedom Wall
Messages are saved in each visitor's own browser (localStorage), so other people won't see them. To share messages between visitors, the site would need a backend such as Firebase or Supabase.

## Hosting for free
Upload the folder to GitHub Pages, Netlify (drag-and-drop) or Vercel.
