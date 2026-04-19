# Recruit

Tinder-style job matching platform where job seekers and recruiters discover each other through a swipe interface. Mutual right-swipes create a match with email notification.

## Tech Stack

- **Framework:** Next.js 16 (App Router) with TypeScript
- **Database:** SQLite via Prisma 6 (not Prisma 7 — downgraded due to SQLite adapter issues)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion (drag-to-swipe cards)
- **Auth:** None — localStorage-persisted user context (MVP)
- **Package manager:** npm

## Commands

```bash
npm run dev        # Start dev server (localhost:3000)
npm run build      # Production build
npm run lint       # ESLint
npx prisma db seed # Seed database (7 job seekers + 7 recruiters)
npx prisma migrate dev  # Run migrations
npx prisma studio  # Database GUI
```

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    page.tsx              # Landing page (role selection)
    layout.tsx            # Root layout with Providers + NavBar
    providers.tsx         # UserContext provider wrapper
    profile/create/       # Profile creation page
    profile/select/       # Profile selection (sign-in)
    swipe/                # Core swipe interface
    matches/              # View mutual matches
  actions/                # Server actions (all DB operations)
    profile.ts            # createJobSeekerProfile, createRecruiterProfile
    candidates.ts         # getCandidates (opposite-role, unswipped)
    swipe.ts              # recordSwipe + mutual match detection
    matches.ts            # getMatches
    profile-list.ts       # getProfiles (for selection page)
  components/             # React components
    swipe-card.tsx        # Framer Motion draggable card
    swipe-buttons.tsx     # Pass/Interested buttons
    match-overlay.tsx     # "It's a Match!" celebration
    match-card.tsx        # Match display card
    nav-bar.tsx           # Sticky top navigation
    tag-input.tsx         # Reusable chip/tag input for skills
    job-seeker-form.tsx   # Job seeker profile form
    recruiter-form.tsx    # Recruiter profile form
    loading-spinner.tsx   # Loading indicator
  context/
    user-context.tsx      # User session context (localStorage-backed)
  lib/
    db.ts                 # Prisma client singleton
    types.ts              # Shared types + skill parsing helpers
    match-email.ts        # Email notification stub (console.log)
prisma/
  schema.prisma           # Database schema (User, JobSeekerProfile, RecruiterProfile, Swipe, Match)
  seed.ts                 # Seed data script
  dev.db                  # SQLite database file
```

## Architecture Patterns

- **Server actions** for all data operations (not API routes)
- **`@/*` import alias** maps to `src/*`
- **Skills** stored as comma-separated strings, parsed with helpers in `lib/types.ts`
- **Match uniqueness:** user IDs sorted lexicographically in Match records to prevent duplicates
- **Prisma singleton** pattern in `lib/db.ts` to avoid connection exhaustion in dev
- **"use client"** components for interactive UI; server actions handle DB access
- **Role-based views:** job seekers see recruiters and vice versa in swipe interface
