<<<<<<< HEAD
# Portfolio — Full Stack

A portfolio website with a React (Vite) frontend and an Express backend that serves project
data and handles contact-form submissions (with email forwarding via nodemailer).

## Structure

```
portfolio/
├── client/          React + Vite frontend
│   └── src/
│       ├── components/   Nav, Hero, Projects, About, Contact, Footer
│       ├── pages/         Home, ProjectDetail, NotFound
│       └── api.js         fetch helpers for the backend
└── server/          Express backend
    ├── routes/
    │   ├── contact.js     POST /api/contact (validated, rate-limited, emails you)
    │   └── projects.js    GET /api/projects, GET /api/projects/:slug
    └── index.js
```

## Run locally

**Backend**
```bash
cd server
cp .env.example .env   # fill in SMTP credentials if you want real emails
npm install
npm run dev             # http://localhost:5000
```

If you leave `SMTP_USER` / `SMTP_PASS` blank, contact submissions are just logged to the
console instead of emailed — handy for local development.

**Frontend**
```bash
cd client
cp .env.example .env
npm install
npm run dev             # http://localhost:5173
```

The Vite dev server proxies `/api/*` to `http://localhost:5000`, so both must be running.

## Customize

- Edit copy, name, and links in `client/src/components/*`
- Edit the `projects` array in `server/routes/projects.js` (swap for a real DB later — just
  replace the in-memory array with a query)
- Update social links in `Footer.jsx`

## Deploy

- **Frontend**: `npm run build` in `client/` → deploy the `dist/` folder to Vercel, Netlify, or
  any static host.
- **Backend**: deploy `server/` to Render, Railway, Fly.io, or any Node host. Set the same env
  vars from `.env.example`, and set `CLIENT_URL` to your deployed frontend's URL, and
  `VITE_API_URL` (frontend) to your deployed backend's URL.

## Gmail SMTP note

If using Gmail for `SMTP_USER`/`SMTP_PASS`, use an **App Password** (requires 2FA enabled on
the Google account), not your regular password.
"# portfolio-website" 
=======
# portfolio-website
>>>>>>> 661ad0d5398195d6713308e53335082968c2c036
