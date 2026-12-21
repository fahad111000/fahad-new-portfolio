# Dev Fahad Portfolio

React + Vite + Tailwind CSS. White soft theme, fully responsive.

## 1. Edit your content
Open `src/data.js` and change only that file:
- `email`, `whatsapp` (country code, no `+`, e.g. `923001234567`), `github`, `linkedin`, `fiverr`
- `photo` and `cv`: put the files inside the `public/` folder and write `"/me.jpg"` / `"/cv.pdf"`
- For each project: add `live` and `github` links, and `image` (screenshot inside `public/projects/`, e.g. `"/projects/shop.png"`)

## 2. Run locally
```bash
npm install
npm run dev
```

## 3. Deploy
```bash
npm run build
```
- **Vercel / Netlify:** import the GitHub repo. Build command `npm run build`, output directory `dist`.
- Or drag-and-drop the `dist` folder on Netlify.
