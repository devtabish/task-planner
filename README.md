# Personal Portfolio Website

A responsive developer portfolio built as Project 1 of my internship.

**Live Demo:** [your-vercel-link]
**Repository:** https://github.com/devtabish/web_dev1

## Features

- Hero section with intro, social links and resume download
- About section with categorized tech stack badges
- Project showcase cards with live demo and GitHub links
- Contact modal with client-side form validation
- Dark / Light theme toggle (saved in localStorage)
- Responsive layout, tested from 320px mobile to desktop
- Smooth-scroll navbar with hamburger menu on mobile

## Tech Stack

React, TypeScript, Vite, Tailwind CSS, React Router, deployed on Vercel.

## Folder Structure

```
src/
├─ components/
│   ├─ Header/MainNavbar.tsx     Navbar + theme toggle
│   └─ Footer/Footer.tsx         Footer
├─ pages/Home/
│   ├─ Home.tsx                  Combines all sections
│   ├─ components/               Hero, About, Project, Contact sections
│   └─ utils/portfolioData.ts    All portfolio content (name, bio, projects)
├─ routes/                       PublicRoutes, PrivateRoute
├─ utils/useTheme.ts             Dark/light theme hook
└─ BaseLayout.tsx                Navbar + page + Footer wrapper
public/resume.pdf                Downloadable resume
```

## How It Works

- **Routing:** `PublicRoutes.tsx` maps `/` to `Home`. `BaseLayout` wraps it with the navbar and footer using `<Outlet />`.
- **Content:** All text and links live in `portfolioData.ts`, so the content can be edited without touching components.
- **Theme:** `useTheme` adds or removes the `dark` class on `<html>` and saves the choice in localStorage. Tailwind `dark:` classes handle the colors.
- **Form validation:** The contact form checks name (min 2 chars), email format and message (min 10 chars), and shows errors under each field.

## Run Locally

```bash
git clone https://github.com/devtabish/web_dev1.git
cd web_dev1
npm install
npm run dev
```

Build for production: `npm run build`

## Git Workflow

Work was done on the `dev` branch and merged into `main` after testing.

## Deployment

Deployed on Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`).

## Challenges and Learnings

- [e.g. Fixed Tailwind dark mode setup with @custom-variant]
- [e.g. Learned how routing and layouts connect in React Router]
- [e.g. Made the layout responsive down to 320px]

## Screenshots

[Add 2-3 screenshots: desktop view, mobile view, dark mode]
