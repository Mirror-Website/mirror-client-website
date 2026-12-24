# Mirror Client Website

A static multi-page website for the Mirror Client project.

## Pages

- `index.html` — homepage and project overview
- `launcher.html` — Minecraft launcher overview and development status
- `rust.html` — Rust Client concept page
- `updates.html` — introduction trailer and development updates
- `support.html` — community support and FAQ
- `404.html` — not-found page

## Preview locally

1. Extract this folder.
2. Open `index.html` in a browser.
3. To preview the video reliably, run a local static server in this folder:

   ```bash
   npx serve .
   ```

   Then open the local URL printed in the terminal.

## Deploy to Cloudflare Pages

Upload the **contents** of this `Mirror-Website` folder to the Cloudflare Pages project. Keep the `assets` folder, `_headers`, `404.html`, and all HTML/CSS/JS files together.

## Trailer

The current trailer is at `assets/mirror-trailer.mp4`. The website uses the same file on the Trailer & Updates page. The poster preview is `assets/trailer-poster.jpg`.

The trailer's final frame currently displays a Discord invite different from the website's current invite. The website buttons use the current invite configured in the HTML pages.

## Important status notes

- January 21, 2027 is the planned Mirror release date, not a guarantee.
- The Minecraft launcher is still in development; no public download is offered here.
- Mirror Rust Client is presented as a concept/in-development project, not a released client.
- Mirror is an independent project and is not affiliated with Mojang or Microsoft.
