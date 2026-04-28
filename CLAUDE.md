# Leon Khan Portfolio — Project Memory

## Project
Single-page personal portfolio website for Leon Khan, a Machine Learning Engineer.
Inspired by https://mirzayasirbaig.netlify.app/ (analyzed for structure only — do not copy assets).

## Stack
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Deployed on Vercel from GitHub

## Design
- Dark theme: near-black background (#0a0a0a or zinc-950)
- Accent color: cyan / electric blue (Tailwind `cyan-400` for highlights, `cyan-500` for buttons)
- Font: Inter (loaded via next/font/google)
- Smooth scroll between sections
- Sticky top nav with section links: Home, About, Skills, Projects, Contact
- Mobile-first responsive design (breakpoints at sm, md, lg)
- Subtle animations on scroll (fade-in / slide-up) — keep tasteful, not flashy

## Sections (in order)
1. **Hero** — greeting, name, role, intro paragraph, "Let's Talk" WhatsApp button, profile photo on the right
2. **About** — longer bio, "Contact Me" CTA
3. **Skills** — grouped skills (Languages, ML/AI, Tools, Other) + "Download CV" button
4. **Projects** — grid of project cards from content.json (image, category tag, title, GitHub link, optional live demo)
5. **Contact** — contact form (Web3Forms) + footer

## Content management approach
- All editable text, links, skill list, and project list live in `content.json` at the project root.
- Profile photo: `public/profile.jpg`
- Resume PDF: `public/resume.pdf`
- Project images: `public/projects/<slug>.jpg`
- The user (Leon) edits `content.json` directly on GitHub web UI to update the site. Vercel auto-rebuilds.

## Personal details
- Name: Leon Khan
- Tagline: Machine Learning Engineer
- Email: leonkhan324063@gmail.com
- GitHub: https://github.com/leon-khan
- LinkedIn: https://www.linkedin.com/in/leon-khan-24a724406
- Kaggle: https://www.kaggle.com/leonkhan324063
- WhatsApp: +8801781264621

## Code conventions
- TypeScript strict mode on
- Components in `app/components/`
- Section components named `Hero.tsx`, `About.tsx`, etc.
- Use semantic HTML (`<section>`, `<nav>`, `<header>`, `<footer>`)
- Tailwind classes only — no separate CSS files except `globals.css`
- All images use Next.js `<Image>` component
- Accessibility: every link has discernible text, every image has alt text

## Placeholder content rule
Where Leon hasn't given specific content yet (bio, project descriptions, skills detail), generate realistic ML engineer placeholder text. Use comments in content.json marking these as `// TODO: Leon to update`.
Use a placeholder profile photo (a simple SVG silhouette saved as `public/profile.jpg` or download a free placeholder).

## Things to NOT do
- Do not create a separate Services section
- Do not add a blog/timeline
- Do not use any paid icon libraries — use lucide-react (free)
- Do not add analytics or tracking
- Do not commit `.env` files