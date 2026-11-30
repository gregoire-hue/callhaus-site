# __________haus — callhaus.co

Static site: plain HTML, CSS and JavaScript, no build step. Hostinger publishes this repository as-is.

## Pages
- `index.html`: landing page with the full-screen reel
- `work/index.html`: project index with hover previews (callhaus.co/work/)
- `about/index.html`: statement, services, clients, contact (callhaus.co/about/)

## Where to change things
- **Projects and hero video:** `assets/js/config.js`. Each project is one line. The order in the file is the order on the page.
- **Colours, sizes, spacing:** the variables at the top of `assets/css/site.css`.
- **About text:** `about/index.html`.
- **Media:** `media/` (hero reel and posters) and `media/work/` (one short clip and/or one image per project). Keep each file under 25 MB.

## Notes
- Fonts are self-hosted in `assets/fonts/` (Anonymous Pro, OFL licence; Garet Book, Type Forward licence: confirm web use before launch).
- Videos are muted, have no audio track and respect "reduce motion" settings.
