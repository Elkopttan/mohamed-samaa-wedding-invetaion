# Mohamed & Sama’a — Wedding Invitation

A responsive wedding invitation website built with React + Vite.

## Run locally

1. Install Node.js (LTS) from https://nodejs.org/
2. Extract this ZIP and open the project folder in VS Code.
3. Open a terminal in that folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed in the terminal (usually `http://localhost:5173`).

To test the production build:

```bash
npm run build
npm run preview
```

## Personalize it

Open `src/main.jsx` and edit the constants near the top:

- `WEDDING_DATE` — currently January 28, 2027 at 8:00 PM.
- `WEDDING_TIME` — currently 8 PM to midnight.
- `VENUE_NAME` and `VENUE_ADDRESS`.
- `MAP_URL` — paste the real Google Maps link.

The sample gallery image URLs are in the `photos` array. Replace those URLs with your own images. The large hero background is in `src/styles.css` under `.hero-image`; the venue image is in `src/main.jsx` under `.details-image-wrap`.

## Notes

- The sample photos load from Unsplash, so an internet connection is needed to display them.
- The venue name, address, and map link are placeholders until you replace them.
- The countdown uses the browser's local time.
