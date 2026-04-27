# JEE + NEET AI Frontend Foundation

Premium frontend starter for an AI-integrated testing and planning platform, built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Three routed pages: Dashboard, Tests, and Profile
- Reusable layout shell with animated navigation
- Stream toggle for JEE and NEET PYQ directory view
- Realistic mock data for charts, stats, and profile preferences
- Motion-first interactions with Framer Motion

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion

## Run Locally

Install dependencies:

```bash
npm install
```

Start dev server:

```bash
./node_modules/.bin/next dev
```

Build for production:

```bash
./node_modules/.bin/next build
```

## Important Note About Current Folder Name

Your workspace folder contains a colon in its name (`JEE:NEETAI`). npm script resolution treats `:` as a path delimiter, so commands like `npm run dev` may fail even when dependencies are installed.

Two ways to avoid this:

- Keep this folder and use direct binaries (`./node_modules/.bin/next ...`) as shown above.
- Rename the folder to something like `jee-neetai` and then use normal npm scripts.

## Project Structure

```text
src/
	app/
		globals.css
		layout.tsx
		page.tsx
		tests/page.tsx
		user/page.tsx
	components/
		app-shell.tsx
		ui/progress-bar.tsx
	lib/
		mock-data.ts
```
