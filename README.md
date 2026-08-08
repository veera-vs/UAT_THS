# THS Systems Website

A responsive, SEO-ready marketing website for **THS Systems** (home-based IT services,
Chidambaram and nearby areas), built with **React + Vite** so it runs on `localhost` for
development and testing before production deployment.

Brand colors: Burgundy `#8D021F` (primary) · Ferrari Red `#FF2800` (accent) — defined as CSS
variables in `src/index.css`.

## Why this stack

- **Vite + React** is the simplest setup that still gives THS Systems a maintainable,
  component-based structure (reusable Header, Footer, Button, ServiceCard) as required by the FRD,
  with an easy upgrade path to a backend, CMS, or booking system later.
- **React Router** handles the multi-page site (Home, About, Services, Final Year Projects,
  Gallery, Testimonials, Contact, Privacy Policy) as a single-page app with clean URLs.
- **Plain CSS with variables** (no Tailwind/UI framework) keeps the project light and easy for a
  solo business owner to maintain, while still being fully responsive.
- No backend framework (Next.js, Express, etc.) is included yet, because the FRD's only dynamic
  requirement is the contact form, which is handled by a trusted third-party form service instead
  of a custom backend — this avoids exposing any API keys or secrets in frontend code.

## Prerequisites (Windows)

1. Install **Node.js LTS (v18 or newer)** from https://nodejs.org — this includes `npm`.
2. Confirm installation by opening **Command Prompt** or **PowerShell** and running:
   ```
   node -v
   npm -v
   ```

## Project Structure

```
ths-systems/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.jsx              # App entry point
    ├── App.jsx                # Routes
    ├── index.css              # Global styles + brand color variables
    ├── siteConfig.js          # Phone/WhatsApp/email/domain placeholders — edit this first
    ├── components/
    │   ├── Header.jsx
    │   ├── Footer.jsx
    │   ├── Button.jsx
    │   ├── CTAButtons.jsx
    │   ├── ServiceCard.jsx
    │   └── useSEO.js          # Sets page title + meta description per page
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── FinalYearProjects.jsx
        ├── Gallery.jsx
        ├── Testimonials.jsx
        ├── Contact.jsx
        ├── PrivacyPolicy.jsx
        └── NotFound.jsx
```

## Setup & Run on Localhost (Windows)

Open **Command Prompt** / **PowerShell** in the project folder:

```
cd ths-systems
npm install
npm run dev
```

The terminal will show a local URL — by default:

```
http://localhost:3000
```

The browser opens automatically. Edit any file in `src/` and the page updates instantly
(hot reload).

## Production Build & Local Test

```
npm run build
npm run preview
```

`npm run build` outputs an optimized production build into the `dist/` folder.
`npm run preview` serves that build locally (default `http://localhost:4173`) so you can confirm
it works exactly like production before deploying.

## Before You Go Live — Replace Placeholders

Open `src/siteConfig.js` and replace:

| Placeholder | Replace with |
|---|---|
| `[PHONE]` | Real phone number, display format |
| `[WHATSAPP]` | Real WhatsApp number, digits only, e.g. `919876543210` |
| `[EMAIL]` | Real business email |
| `[WEBSITE DOMAIN]` | Domain once purchased/connected |
| `[GOOGLE MAPS LINK]` | Google Maps embed URL for the service area |
| `[SOCIAL MEDIA LINKS]` | Real social profile URLs, if any |

Also replace:
- **`src/pages/Contact.jsx`** — set `FORM_ENDPOINT` to a real form service URL (see below).
- **`src/pages/Testimonials.jsx`** — replace placeholder quotes with genuine customer testimonials,
  or leave the page unpublished until real testimonials exist. Do not use fabricated reviews.
- **`src/pages/Gallery.jsx`** — replace the image placeholders with real photos of THS Systems' work.
- **`public/favicon.svg`** — replace with a real logo if available.
- **`public/robots.txt`** / **`public/sitemap.xml`** — update `[WEBSITE DOMAIN]` once live.

### Contact form setup

The form in `src/pages/Contact.jsx` posts JSON to `FORM_ENDPOINT`. It's written to work with any
service that accepts a JSON POST and returns a 2xx response, such as:
- [Formspree](https://formspree.io) (free tier available)
- [Web3Forms](https://web3forms.com) (free tier available)

Create a free account with one of these, get your endpoint/access-key URL, and paste it into
`FORM_ENDPOINT` in `src/pages/Contact.jsx`. This keeps all form handling server-side on the form
provider's infrastructure — no API key or secret needs to live in this codebase. Until it's
configured, the form will show a message directing visitors to Call or WhatsApp instead.

## Manual Testing Checklist

- [ ] `npm install` completes with no errors
- [ ] `npm run dev` starts and the site loads at `http://localhost:3000`
- [ ] Every nav link (Home, About, Services, Final Year Projects, Gallery, Testimonials, Contact) loads
- [ ] Call button opens the phone dialer on a mobile device
- [ ] WhatsApp button opens the correct chat
- [ ] Contact form shows validation errors for empty required fields
- [ ] Contact form shows a success message once `FORM_ENDPOINT` is configured and submission succeeds
- [ ] Layout looks correct at mobile (375px), tablet (768px), and desktop (1280px) widths
- [ ] No errors in the browser console (F12 → Console)
- [ ] No broken images or links
- [ ] Tab key navigates through header, nav, and form fields with a visible focus outline
- [ ] `npm run build` completes with no errors
- [ ] `npm run preview` serves the production build correctly at `http://localhost:4173`

## SEO & Performance Notes

- Each page sets its own `<title>` and meta description via `useSEO()` — check
  `src/pages/*.jsx` to adjust wording per page.
- `public/robots.txt` and `public/sitemap.xml` are placeholders — update the domain and confirm
  the sitemap URL list once the final page set is locked in.
- Images added to Gallery/Services should be compressed and given descriptive `alt` text.
- Consider adding `loading="lazy"` to any large images added later (the map iframe already uses it).

## Production Deployment (After Local Approval)

This is a static site after `npm run build` (output in `dist/`), so it can be deployed to any
static host, for example:
- Netlify or Vercel (free tiers, connects to a Git repo, auto-builds on push)
- Any standard web host that can serve static files over HTTPS

General steps:
1. Push the project to a Git repository (GitHub/GitLab).
2. Connect the repository to your chosen host; set the build command to `npm run build` and the
   output directory to `dist`.
3. Configure the custom domain and DNS once ready.
4. Confirm HTTPS is enabled (most static hosts do this automatically).
5. Re-run the full manual testing checklist above against the live production URL.
6. Add the live URL to the THS Systems Google Business Profile.

## Security Notes

- No API keys or secrets are stored in this codebase.
- The contact form relies on a third-party form service's server-side handling — do not switch to
  a custom backend without keeping secrets in environment variables (never in `src/`).
- If a custom backend is added later, validate and sanitize all inputs server-side as well as
  client-side, and add spam protection (rate limiting or CAPTCHA) to the contact endpoint.
