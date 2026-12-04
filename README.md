# CityMart Landing Page (Standalone Static Site)

Temporary static landing page for **CityMart Enterprises** (`citymart-landing/`), completely separated from the Laravel backend and Flutter apps so you can deploy it immediately to an HTTPS Vercel URL for **Meta Business Domain Verification** and **WhatsApp Business / Fast2SMS OTP approval**, and later move or replace it with your React landing page repository.

## Files Included

- `index.html` — Landing page highlighting **CityMart Enterprises**, `2776, Pathshala Road, Khekra, Bagpat, UP 250101`, phone `+91 9275222383`, service categories, and FAQ
- `privacy-policy.html` — Public Privacy Policy (`/privacy-policy` on Vercel with `cleanUrls`)
- `terms.html` — Public Terms of Service (`/terms` on Vercel with `cleanUrls`)
- `styles.css` — Responsive, accessible stylesheet
- `app.js` — Copy-to-clipboard button behavior
- `vercel.json` — Static Vercel configuration (`cleanUrls: true`)

## Option A: Deploy Directly to Vercel (Fastest)

```bash
cd citymart-landing
npx vercel --prod
```

Follow the prompts to get an instant `https://<project>.vercel.app` URL.

## Option B: Move to a New Separate GitHub Repo

1. Copy the contents of `citymart-landing/` into your new repo root.
2. Push to GitHub and import the repo in Vercel (Framework Preset: **Other**, Output Directory: `.`).

## Meta Business Domain Verification

Once Meta Business Manager gives you a `<meta name="facebook-domain-verification" content="..." />` tag (or HTML verification file):

1. Open `index.html` and uncomment/paste your Meta token into the `<meta name="facebook-domain-verification" ... />` line inside `<head>`, **or** drop Meta's `.html` file directly into `citymart-landing/`.
2. Re-deploy (`npx vercel --prod` or `git push`).
3. Click **Verify Domain** in Meta Business Settings.
