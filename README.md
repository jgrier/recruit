# Recruit

A Tinder-style job matching app. Job seekers and recruiters swipe through profiles — when both sides swipe right on each other, it's a match!

## What It Does

- **Job seekers** create a profile with their skills, experience, and desired role
- **Recruiters** create a profile with their company, job title, and required skills
- Both sides **swipe through candidates** from the opposite role — swipe right if interested, left to pass
- When two people swipe right on each other, they get a **mutual match** with each other's contact info

## Prerequisites

You'll need **Node.js** installed on your computer (version 18 or higher).

**Don't have Node.js?** Here's how to install it:

- **Mac:** Open Terminal and run `brew install node` (if you have [Homebrew](https://brew.sh)), or download the installer from [nodejs.org](https://nodejs.org)
- **Windows:** Download the installer from [nodejs.org](https://nodejs.org) and run it
- **Linux:** Run `sudo apt install nodejs npm` (Ubuntu/Debian) or see [nodejs.org](https://nodejs.org)

To check if Node.js is installed, open a terminal and run:

```bash
node --version
```

You should see a version number like `v18.x.x` or higher.

## Getting Started

Open a terminal, navigate to where you want the project, and run these commands one at a time:

### 1. Clone the repo

```bash
git clone https://github.com/jgrier/recruit.git
cd recruit
```

### 2. Install dependencies

```bash
npm install
```

This will download everything the app needs. It may take a minute or two.

### 3. Set up the database

```bash
echo 'DATABASE_URL="file:./dev.db"' > .env
npx prisma migrate dev --name init
```

The first command creates a configuration file. The second command creates the database.

### 4. Load sample data

```bash
npx prisma db seed
```

This fills the database with sample job seekers and recruiters so you can try the app right away.

### 5. Start the app

```bash
npm run dev
```

Open your browser and go to **[http://localhost:3000](http://localhost:3000)**

## How to Use It

1. **Pick a role** — On the home page, click "I'm a Job Seeker" or "I'm a Recruiter"
2. **Create a profile** — Fill out the form with your details, or click "Select an existing profile" at the top to use one of the sample profiles
3. **Start swiping** — You'll see cards for people on the other side. Drag a card right (or click "Interested") to show interest, or drag left (or click "Pass") to skip
4. **Check your matches** — Click "Matches" in the top navigation to see everyone you've mutually matched with

## Troubleshooting

**"command not found: npm"** — Node.js isn't installed. See the [Prerequisites](#prerequisites) section above.

**The page is blank or shows an error** — Make sure the dev server is still running in your terminal (`npm run dev`). If you closed it, run it again.

**"No candidates available"** — You've swiped through everyone! Try switching to a different profile (click your name in the top navigation bar, then "Switch Profile") or re-seed the database:

```bash
npx prisma db seed
```

**Port 3000 is already in use** — Another app is using that port. Either close it, or start Recruit on a different port:

```bash
npm run dev -- -p 3001
```

Then open [http://localhost:3001](http://localhost:3001) instead.
