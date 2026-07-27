# Bird of Paradise

A Next.js motel website with an admin dashboard for reservations, gallery, and contact messages. Deployed on **Vercel** with **MongoDB Atlas** for data and **Vercel Blob** for image storage.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Local development](#local-development)
- [Environment variables](#environment-variables)
- [Database (MongoDB Atlas)](#database-mongodb-atlas)
- [Create an admin user](#create-an-admin-user)
- [Deploy to Vercel](#deploy-to-vercel)
- [Custom domain + Spaceship DNS (split setup)](#custom-domain--spaceship-dns-split-setup)
- [DNS backup and restore](#dns-backup-and-restore)
- [Troubleshooting](#troubleshooting)
- [Project structure](#project-structure)
- [API overview](#api-overview)

---

## Features

- Public pages: home, gallery, reservations, contact
- Admin dashboard: reservations, gallery, messages, profile
- Image upload to Vercel Blob (max 4.5 MB, images only)
- JWT auth for admin login
- MongoDB via Mongoose (`users`, `reservations`, `galleryimages`, `contactmessages`)

---

## Tech stack

| Layer | Service |
|-------|---------|
| App | Next.js 13 (App Router) |
| Hosting | Vercel |
| Database | MongoDB Atlas |
| Image storage | Vercel Blob |
| Domain registrar / DNS | Spaceship (nameservers) |
| Optional subdomain | Spaceship Web Hosting (e.g. PHP) |

---

## Local development

### Prerequisites

- Node.js 20+ (20.19+ recommended if installing Prisma without `--ignore-scripts`)
- npm

### Install and run

```bash
git clone <your-repo-url>
cd birdofparadise
npm install
```

If `npm install` fails on Prisma (Node version), the app uses Mongoose—not Prisma—for runtime:

```bash
npm install --ignore-scripts
```

Create `.env.local` (see [Environment variables](#environment-variables)), then:

```bash
npm run build   # optional sanity check
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment variables

Create `.env.local` in the project root. **Never commit this file.**

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB Atlas connection string |
| `JWT_SECRET` | Yes | Long random string for auth tokens (generate with Node—see below) |
| `BLOB_READ_WRITE_TOKEN` | Yes (gallery uploads) | From Vercel Blob store |
| `NEXT_PUBLIC_SITE_URL` | Production | e.g. `https://birdofparadise.co.rw` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | WhatsApp button / reservations |
| `NEXT_PUBLIC_PHONE_NUMBER` | Optional | Contact page |
| `NEXT_PUBLIC_EMAIL` | Optional | Contact page |
| `NEXT_PUBLIC_ADDRESS` | Optional | Contact page |

**Example `.env.local` (placeholders):**

```env
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net
JWT_SECRET=<generate-a-long-random-string>
BLOB_READ_WRITE_TOKEN=<from-vercel-blob-store>
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=0786655505
NEXT_PUBLIC_PHONE_NUMBER=
NEXT_PUBLIC_EMAIL=
NEXT_PUBLIC_ADDRESS=
```

**Generate `JWT_SECRET`:**

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

> **Build note:** `MONGODB_URI` must be set during `next build` (Vercel included). The app throws at build time if it is missing when API routes are collected.

---

## Database (MongoDB Atlas)

### Option A: Use an existing cluster

Get `MONGODB_URI` from your teammate or Atlas dashboard.

### Option B: Create your own cluster

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) → create free cluster
2. Database user + password
3. **Network Access** → allow `0.0.0.0/0` (required for Vercel’s dynamic IPs)
4. Copy connection string into `MONGODB_URI`

### Collections (auto-created by Mongoose)

| Collection | Model | Purpose |
|------------|-------|---------|
| `users` | `User` | Admin login |
| `reservations` | `Reservation` | Booking requests |
| `galleryimages` | `GalleryImage` | Gallery metadata + image URLs |
| `contactmessages` | `ContactMessage` | Contact form |

No manual schema import needed—the models in `models/` define structure.

---

## Create an admin user

The register page UI is disabled, but `POST /api/auth/register` works.

**Option 1 — API (local or production):**

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Admin","email":"admin@example.com","password":"yourpassword123"}'
```

Then in Atlas → `users` collection → set `"role": "admin"` on that user.

**Option 2 — One-off Node script** (hash password via Mongoose/bcrypt)—run locally with `MONGODB_URI` set.

Login: `/login` → redirects to `/admin`.

---

## Deploy to Vercel

### 1. Push code to GitHub

```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### 2. Import project in Vercel

1. [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo
3. Framework: **Next.js** (auto-detected)

### 3. Environment variables (before first deploy)

In Vercel → **Settings → Environment Variables**, add for **Production**, **Preview**, and **Development**:

- `MONGODB_URI`
- `JWT_SECRET` (use a strong production secret, not `dev-secret-change-me`)
- `NEXT_PUBLIC_SITE_URL` → `https://yourdomain.co.rw`
- `NEXT_PUBLIC_*` contact fields as needed

### 4. Vercel Blob

1. Project → **Storage** → **Create Database** → **Blob**
2. Access: **Public**
3. Connect to project → auto-adds `BLOB_READ_WRITE_TOKEN`

### 5. Deploy

Click **Deploy**. Fix build errors (usually missing env vars or MongoDB network access).

### 6. MongoDB Atlas for production

**Network Access** must include `0.0.0.0/0` so Vercel can connect.

---

## Custom domain + Spaceship DNS (split setup)

Use this when:

- **Main domain** → Vercel (this Next.js app)
- **Subdomain** (e.g. `myparadise.yourdomain.co.rw`) → Spaceship Web Hosting (PHP or other)
- Domain registered on **Spaceship** with nameservers `launch1.spaceship.net` / `launch2.spaceship.net`

> **Critical:** Live DNS is controlled in **Spaceship Advanced DNS**, not only the `.co.rw` registry panel (e.g. AOS), if nameservers point to Spaceship.

### Step 1 — Add domains in Vercel

**Settings → Domains** → add:

- `yourdomain.co.rw`
- `www.yourdomain.co.rw`

Copy the **exact** records Vercel shows (they are project-specific). Example format:

| Type | Name | Value |
|------|------|--------|
| A | `@` | `216.198.79.1` (or current IP from Vercel dashboard) |
| CNAME | `www` | `xxxxxxxx.vercel-dns-017.com.` |

Legacy values `76.76.21.21` and `cname.vercel-dns.com` may still work; prefer what Vercel displays for your project.

### Step 2 — Create a Spaceship DNS preset

**DNS Presets Manager** → create preset (e.g. `Vercel main + Spaceship subdomain`):

| Host | Type | Value |
|------|------|--------|
| `@` | A | Vercel A record from dashboard |
| `www` | CNAME | Vercel CNAME from dashboard |
| `myparadise` | A | Spaceship hosting IP (e.g. `66.29.148.173`) |
| `www.myparadise` | CNAME | `myparadise.yourdomain.co.rw` |
| `ftp.myparadise` | A | Same Spaceship IP (if needed) |
| `webdisk.myparadise` | A | Same Spaceship IP (if needed) |

**Set as default when saving preset:** choose **None** (only affects future domain registrations).

### Step 3 — Apply preset via Connection Manager

If Web Hosting preset locks DNS records:

1. **Connection App Manager** → select domain → **Disconnect all** products
2. Reconnect domain → choose **DNS Preset** → your custom preset
3. Review → **Finish**
4. If **“Add conflicting records?”** appears for duplicate `myparadise` rows → **Cancel** (do not add duplicates)
5. Confirm **Advanced DNS** shows one record per host (no duplicate `@` or `www`)

### Step 4 — Verify

| Check | Expected |
|-------|----------|
| Vercel Domains | **Valid Configuration** |
| `nslookup yourdomain.co.rw` | Vercel A IP |
| `nslookup www.yourdomain.co.rw` | Vercel CNAME target |
| `nslookup myparadise.yourdomain.co.rw` | Spaceship IP |
| Browser | `https://yourdomain.co.rw` → Vercel app |
| Browser | `https://myparadise.yourdomain.co.rw` → Spaceship site |

Propagation with TTL 5 min: often **15–30 minutes**.

### Split DNS diagram

```
yourdomain.co.rw          ──A/CNAME──►  Vercel (Next.js + /api)
www.yourdomain.co.rw      ──CNAME────►  Vercel
myparadise.yourdomain.co.rw ──A──────►  Spaceship (PHP / hosting)
```

---

## DNS backup and restore

Before changing Spaceship DNS, save current records.

### Backup template (all on Spaceship hosting)

**Main domain:**

| Host | Type | Value |
|------|------|--------|
| `@` | A | `<spaceship-ip>` |
| `ftp` | A | `<spaceship-ip>` |
| `webdisk` | A | `<spaceship-ip>` |
| `www` | CNAME | `yourdomain.co.rw` |
| `@` | TXT | `v=spf1 include:spf.shared.spaceship.host ~all` |

**Subdomain (myparadise):**

| Host | Type | Value |
|------|------|--------|
| `myparadise` | A | `<spaceship-ip>` |
| `www.myparadise` | CNAME | `myparadise.yourdomain.co.rw` |
| `ftp.myparadise` | A | `<spaceship-ip>` |
| `webdisk.myparadise` | A | `<spaceship-ip>` |
| `myparadise` | TXT | `v=spf1 include:spf.shared.spaceship.host ~all` |

To restore full Spaceship hosting for the main site: revert `@` / `www` to the backup values and remove Vercel A/CNAME.

---

## Troubleshooting

### Vercel build fails: `MONGODB_URI` missing

Add `MONGODB_URI` in Vercel env vars and redeploy.

### Build log: `MongooseServerSelectionError` / IP whitelist

Atlas → **Network Access** → allow `0.0.0.0/0`.

### Vercel domain: Invalid Configuration (long wait)

- Confirm DNS is edited in **Spaceship**, not only the registry panel
- Remove duplicate A/CNAME records (two `@` A records = broken)
- Use **current** records from Vercel Domains page
- Delete malformed records (e.g. wrong hostname or A record pointing to a hostname)

### Spaceship: “Add conflicting records?”

- **Cancel** — do not add duplicates
- Disconnect hosting or use support to **replace** records, not stack them
- Apply custom preset, then **Finish** on Review

### Gallery upload fails

Create Vercel Blob store; ensure `BLOB_READ_WRITE_TOKEN` is set.

### `npm install` fails on Prisma Node version

```bash
npm install --ignore-scripts
```

### Logout broken

`app/api/auth/logout/route.js` imports `removeAuthCookie` but `lib/auth.js` exports `clearAuthCookie`—fix import if needed.

---

## Project structure

```
app/
├── api/              # Backend API routes (run on Vercel)
│   ├── auth/         # Login, register, profile
│   ├── gallery/      # Gallery CRUD
│   ├── reservations/
│   ├── contact/
│   └── upload/       # Vercel Blob upload/delete
├── admin/            # Admin dashboard
├── components/
models/               # Mongoose schemas
lib/
├── mongodb.js        # DB connection
└── auth.js           # JWT helpers
```

---

## API overview

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/upload` | POST | Upload image to Vercel Blob |
| `/api/upload?url=` | DELETE | Delete blob by URL |
| `/api/gallery` | GET/POST | List / create gallery entries |
| `/api/reservations` | GET/POST | List / create reservations |
| `/api/contact` | GET/POST | Contact messages |
| `/api/auth/login` | POST | Admin login |
| `/api/auth/register` | POST | Register user (UI disabled) |

Upload limits: images only, max **4.5 MB**.

---

## Reusable checklist (new project)

- [ ] Clone repo, `npm install`, `.env.local`
- [ ] MongoDB Atlas cluster + `0.0.0.0/0` network access
- [ ] Create admin user in `users` collection
- [ ] Push to GitHub
- [ ] Vercel import + all env vars + Blob store
- [ ] Deploy and test `.vercel.app` URL
- [ ] Add custom domain in Vercel; copy DNS records
- [ ] Spaceship: custom DNS preset (Vercel + optional subdomain)
- [ ] Apply preset / Connection Manager; avoid duplicate records
- [ ] Verify Valid Configuration + HTTPS
- [ ] Set `NEXT_PUBLIC_SITE_URL` to production domain and redeploy

---

## License

Private project.
