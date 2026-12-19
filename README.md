# Mark Neil N. Galvez — Portfolio (Retro Edition)

A retro arcade-style developer portfolio built with plain HTML, CSS and JavaScript.
No build step and no dependencies to install.

## Run locally

1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

(Opening `index.html` directly in a browser also works.)

## Project structure

```
index.html              Page markup and script/style links
css/
  base.css              Variables, resets, buttons, panels, headings
  hud.css               Top bar: logo, navigation, XP score
  title.css             Title screen
  player.css            Player card and inventory
  stages.css            Project stage select
  quests.css            Quest log: education, Educ-Tour, certificate
  contact.css           Continue screen and footer
  components.css        Toast, lightbox, scroll reveal
  responsive.css        Mobile and reduced-motion rules
js/                     (loaded in this order)
  data.js               Your content: projects, inventory, Educ-Tour stops
  core.js               Helpers, image helper, sound effects
  inventory.js          Inventory grid
  stages.js             Project stage select and detail panel
  quests.js             Quest log
  lightbox.js           Click-to-enlarge photos
  interactions.js       Start key, scroll reveal, toast, XP score, countdown
  stars.js              Animated pixel starfield
assets/images/          Profile photo, project screenshots, tour photos, certificate (.webp)
```

## Editing

- **Projects, tech, links:** `js/data.js` (the `P` array).
- **Inventory items:** `js/data.js` (the `INV` array).
- **Educ-Tour stops and photos:** `js/data.js` (the `TOUR` array).
- **Name, tagline, contact links:** `index.html`.
- **Add an image:** put a `.webp` or `.jpg` in `assets/images/` and use its file name
  (without the extension) in `data.js`.
- **Colors:** the CSS variables at the top of `css/base.css`.

## Deploy

- **Vercel:** push this folder to GitHub, then import the repo in Vercel. No build settings needed.
- **GitHub Pages:** enable Pages on the repo, serving from the main branch root.
- **Netlify:** drag the folder into Netlify Drop.

## Notes

- The fonts (Press Start 2P, VT323) load from Google Fonts, so an internet connection is needed.
- Sound effects are off by default and only play if the visitor turns them on.
- Animations are reduced for visitors who have "reduce motion" enabled.
