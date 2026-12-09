# Fatima Muhammad Hanif — Portfolio

Personal site of Fatima Muhammad Hanif, MERN Stack Developer & Agentic AI Engineer.
Next.js 16 (App Router) · Tailwind CSS v4 · Firebase (Firestore via firebase-admin).

> Design rules, content facts and the build plan live in [CLAUDE.md](./CLAUDE.md). Read it before changing anything.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in what you have; everything is optional for local dev
npm run dev                  # http://localhost:3000
```

## Media

Raw screen recordings sit in the project root and are git-ignored. Rebuild the web versions with:

```bash
bash scripts/media.sh          # all projects (needs ffmpeg)
bash scripts/media.sh medibot  # just one
```

## Firebase (contact form)

1. Create a Firebase project → **Firestore Database** → create in *production mode*.
2. Project settings → **Service accounts** → *Generate new private key*.
3. Put `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` in `.env.local` (and in your host's env vars).
4. Deploy the locked-down rules: `firebase deploy --only firestore:rules` (uses `firebase.json`).
5. Optional email alerts: install the **Trigger Email from Firestore** extension (collection `mail`) and set
   `CONTACT_NOTIFY_EMAIL`.

Messages land in the `messages` collection. Without credentials the form tells visitors to email directly.

## Deploy

- **Vercel (recommended):** import the repo, add the env vars from `.env.example`, set `NEXT_PUBLIC_SITE_URL` to
  the final domain, deploy.
- **Netlify:** `netlify.toml` at the repo root points the build at this folder; Netlify detects Next.js and
  runs it with its Next.js runtime. Add the env vars from `.env.example` in the Netlify UI. If
  `NEXT_PUBLIC_SITE_URL` is unset, the site's Netlify URL is used for canonical links and the sitemap.
- **Firebase App Hosting:** `firebase init apphosting`, then connect the GitHub repo. `apphosting.yaml` is included;
  firebase-admin uses default credentials there, so no key is needed.

After the first deploy: add the domain, verify it in Google Search Console (`GOOGLE_SITE_VERIFICATION`), submit
`/sitemap.xml`, and link the domain from LinkedIn, GitHub, Upwork, Medium and YouTube.
