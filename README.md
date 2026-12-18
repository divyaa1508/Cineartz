# CINEARTZ website

React + Vite site with GSAP ScrollTrigger, Lenis smooth scrolling and a Three.js hero carousel.

## Run it

```
npm install          # first time only
npm run dev          # development, then open http://localhost:5173
npm run lint         # code check
npm run build        # production files in dist/ (Vercel, Netlify, normal hosting)
npm run preview      # opens the production build locally
npm run build:wamp   # files in dist-wamp/, served by WAMP at http://localhost/cineartz/
```

Run `npm run build:wamp` again after every change you want to see at the WAMP address.

## Before launch

Everything below is in `src/data/site.js`, except the site address.

1. **Contact details:** fill in `contact.email`, `contact.phone` and `contact.address`. Empty fields stay hidden.
2. **Contact form:** set `contact.formEndpoint` to a form service URL (for example Formspree) that accepts a JSON POST. Without it, the form opens the visitor's email app using `contact.email`. With neither, the form tells the visitor that the message was not sent.
3. **Social links:** add them to `social`. The list is hidden while it is empty.
4. **Projects:** the six projects are labelled as concepts. Replace them with client work when it is available.
5. **Site address:** set `VITE_SITE_URL` (in `.env`, or in the Vercel settings) to the full address, such as `https://example.com`, without a slash at the end. Link previews on social media need it.

## Deploy to Vercel

1. Push this folder to a GitHub repository. `node_modules`, `dist` and `dist-wamp` are already ignored.
2. In Vercel choose **Add New > Project** and import the repository.
3. Keep the detected settings: framework **Vite**, build command `npm run build`, output directory `dist`.
4. Under **Environment Variables** add `VITE_SITE_URL` with the final address.
5. Select **Deploy**. `vercel.json` already sends every address to the app, so links such as `/pricing` open directly.

If the address changes later, update `VITE_SITE_URL` and redeploy.

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/site.js` | All text, packages, prices, links and image names |
| `src/pages/` | One file per page |
| `src/animations/` | Scrolling, GSAP setup, and the motion maths for the pricing and floating cards |
| `src/components/HeroRing.jsx` | 3D carousel on the home page |
| `src/components/PricingCarousel.jsx` | 3D pricing carousel |
| `src/components/FloatingCards.jsx` | Pictures that float around the closing headline |
| `src/components/HowWeWork.jsx` | 3D process flip |
| `src/styles/global.css` | Colours and fonts (variables at the top) |
| `src/styles/responsive.css` | Adjustments per screen size |
| `public/images/` | Artwork; each picture also has a smaller `-640` version for phones |
| `public/logo/`, `public/favicon/`, `public/videos/` | Official logo, browser icons, showreel |
