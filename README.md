# Prept

**AI-powered mock interview platform.** Candidates book live video interviews with real interviewers, and receive an instant, AI-generated feedback report after each session — covering overall rating, technical/communication/problem-solving analysis, strengths, and areas to improve.

Built with the Next.js App Router, Prisma + PostgreSQL, Stream video, and Google Gemini.

---

## ✨ Features

- **Live video interviews** — 1:1 sessions powered by [Stream](https://getstream.io/) video.
- **AI feedback reports** — post-session performance analysis generated with Google Gemini (rating, technical/communication/problem-solving breakdown, strengths & improvements).
- **Role-based onboarding** — users join as an **Interviewee** or **Interviewer**.
- **Booking & availability** — interviewers publish time slots; candidates book open sessions.
- **Credit system & plans** — tiered plans (Free / Starter / Pro) with credit-based bookings and transaction history.
- **Interviewer payouts** — earnings tracked per session with an admin-approved payout flow.
- **Auth & security** — authentication via [Clerk](https://clerk.com/) and bot/rate-limit protection via [Arcjet](https://arcjet.com/).
- **Transactional email** — powered by Resend + React Email.

## 🛠 Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js (App Router), React |
| Styling | Tailwind CSS, shadcn/ui, lucide-react |
| Auth | Clerk |
| Database | PostgreSQL + Prisma ORM |
| Video | Stream Video SDK |
| AI | Google Gemini (`@google/generative-ai`) |
| Security | Arcjet |
| Email | Resend + React Email |

## 🗂 Data Models

`User` · `Availability` · `Booking` · `Feedback` · `CreditTransaction` · `Payout` — see [`prisma/schema.prisma`](prisma/schema.prisma).

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+
- A PostgreSQL database
- Accounts / API keys for Clerk, Stream, Google Gemini, Arcjet, and Resend

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
Create a `.env` file in the project root:

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/prept"

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Stream (video)
NEXT_PUBLIC_STREAM_API_KEY=
STREAM_SECRET_KEY=

# Google Gemini (AI feedback)
GEMINI_API_KEY=

# Arcjet (security)
ARCJET_KEY=

# Resend (email)
RESEND_API_KEY=

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
ADMIN_PAYOUT_PASSWORD=
```

### 4. Set up the database
```bash
npx prisma migrate deploy   # apply migrations
npx prisma generate         # generate the Prisma client
```

### 5. Run the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## 📁 Project Structure

```
app/            # Next.js App Router routes (dashboard, explore, appointments, onboarding, api)
actions/        # Server actions (bookings, calls, payouts, users)
components/     # UI components (FeedbackModal, AppointmentCard, reusables, ui/)
lib/            # Prisma client, helpers, shared data & config
prisma/         # Schema, migrations, seed script
```

---

_This is an AI Interview Platform · 2026_
