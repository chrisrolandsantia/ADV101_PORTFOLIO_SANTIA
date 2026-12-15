# Personal Portfolio Website — Chris Roland D. Santia

A responsive, multi-page personal portfolio website built with **Next.js (App Router)**, **JavaScript**, and **Tailwind CSS** for the **ADV101 Final Project**. It showcases my background, technical skills, academic projects, downloadable resume, and contact form.

## Live Demo
- **Vercel Deployment:** https://adv101-portfolio-santia.vercel.app
- **GitHub Repository:** https://github.com/chrisrolandsantia/ADV101_PORTFOLIO_SANTIA

## Features
- **Multi-Page Navigation (App Router):** Dedicated routes for Home (`/`), About (`/about`), Skills (`/skills`), Projects (`/projects`), and Contact (`/contact`) with active-link highlighting and a responsive mobile hamburger menu.
- **Dark / Light Theme Toggle:** Global theme switching powered by React `useContext`, `useState`, and `useEffect`.
- **Dynamic Projects Showcase:** Reusable `ProjectCard` components rendering project data from `data/projects.js` with category filtering powered by `useMemo`.
- **Skills & Downloadable Resume:** Dynamic skill badges rendered via `.map()` with unique keys and direct access to a downloadable PDF resume (`public/resume.pdf`).
- **Validated Contact Form:** Controlled form inputs using `useState` with empty-field validation, email format verification, and success/error feedback messages.

## Tech Stack
- **Framework:** Next.js (App Router, JavaScript)
- **Styling:** Tailwind CSS
- **Hosting:** Vercel
- **Version Control:** Git & GitHub

## Setup and Run Instructions
1. **Clone the repository:**
   ```bash
   git clone https://github.com/chrisrolandsantia/ADV101_PORTFOLIO_SANTIA.git

   cd ADV101_PORTFOLIO_SANTIA
