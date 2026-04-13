# RH Raleigh | The Gallery at North Hills
Full-stack website with restaurant reservations, contact form, and admin dashboard.

---

## Tech Stack
- **Backend**: Node.js + Express
- **Database**: lowdb (JSON file — zero setup, no separate server needed)
- **Frontend**: Vanilla HTML/CSS/JS
- **Auth**: Session-based with bcrypt password hashing

---

## Quick Start (Local)

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
npm start
```

### 3. Open in browser
| URL | Description |
|-----|-------------|
| http://localhost:3000 | Main website (desktop) |
| http://localhost:3000/mobile | Mobile-optimized site |
| http://localhost:3000/reserve | Reservation booking |
| http://localhost:3000/contact | Contact form |
| http://localhost:3000/admin | Admin dashboard |

### 4. Admin login
- **Username**: `admin`
- **Password**: `admin123`
- ⚠️ Change this immediately after first login via Settings → Change Password

---

## Project Structure
```
rh-raleigh/
├── server.js              # Express app entry point
├── package.json
├── db/
│   ├── database.js        # DB init + default admin seed
│   └── db.json            # Auto-created data file (git-ignored)
├── routes/
│   ├── reservations.js    # POST/GET/DELETE /api/reservations
│   ├── contact.js         # POST /api/contact
│   └── admin.js           # All /api/admin/* routes (auth required)
└── public/
    ├── index.html         # Desktop website
    ├── mobile.html        # Mobile website
    ├── reserve.html       # 3-step reservation booking flow
    ├── contact.html       # Contact inquiry form
    └── admin.html         # Admin dashboard SPA
```

---

## API Reference

### Public Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/reservations/availability?date=YYYY-MM-DD` | Get available time slots |
| POST | `/api/reservations` | Create reservation |
| GET | `/api/reservations/:id` | Get reservation summary |
| DELETE | `/api/reservations/:id` | Cancel reservation (requires email) |
| POST | `/api/contact` | Submit contact inquiry |

### Admin Endpoints (require session)
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/admin/login` | Sign in |
| POST | `/api/admin/logout` | Sign out |
| GET | `/api/admin/stats` | Dashboard stats |
| GET | `/api/admin/reservations` | List reservations (filter/search/paginate) |
| PATCH | `/api/admin/reservations/:id` | Update status / add notes |
| DELETE | `/api/admin/reservations/:id` | Delete reservation |
| GET | `/api/admin/contacts` | List contact inquiries |
| PATCH | `/api/admin/contacts/:id` | Update status / add notes |
| DELETE | `/api/admin/contacts/:id` | Delete inquiry |
| GET | `/api/admin/settings` | Get site settings |
| PATCH | `/api/admin/settings` | Update settings |
| POST | `/api/admin/change-password` | Change admin password |

---

## Deployment

### Option A — Railway (recommended, free tier)
1. Push to a GitHub repo
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
3. Set environment variables (see below)
4. Deploy — Railway auto-detects Node.js

### Option B — Render (free tier)
1. Push to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Build command: `npm install`
4. Start command: `npm start`

### Option C — Fly.io
```bash
npm install -g flyctl
fly auth login
fly launch
fly deploy
```

---

## Environment Variables
Create a `.env` file (or set in your hosting dashboard):

```env
PORT=3000
SESSION_SECRET=change-this-to-a-long-random-string
NODE_ENV=production
```

To generate a strong SESSION_SECRET:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## Adding Email Notifications (optional)
Install nodemailer: `npm install nodemailer`

Then in `routes/reservations.js` and `routes/contact.js`, add after saving to DB:
```js
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});
await transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: 'your@email.com',
  subject: 'New Reservation',
  text: `${reservation.name} booked for ${reservation.date} at ${reservation.time}`
});
```

---

## Security Notes
- Sessions are HTTP-only and expire after 8 hours
- Rate limiting: 100 req/15min general, 10 submissions/hour for forms
- All admin routes require authenticated session
- Passwords hashed with bcrypt (10 rounds)
- Helmet.js sets security headers
- **In production**: set `NODE_ENV=production` and use HTTPS (Railway/Render do this automatically)

---

## Upgrading the Database
lowdb stores everything in `db/db.json`. For higher traffic, swap to PostgreSQL:
1. `npm install pg`
2. Replace lowdb calls in `routes/` with `pg` queries
3. Railway and Render both offer free Postgres add-ons
