# Leon Khan — Portfolio

Personal portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## Run locally

```bash
# 1. Install dependencies
npm install

# 2. Copy the env template and add your Web3Forms key (see Contact form section below)
cp .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Update content

All text, links, skills, and project details live in **`content.json`** at the project root. Edit this file directly on GitHub — Vercel auto-rebuilds on every push.

### Bio, tagline, and social links

Edit the `hero` and `about` sections in `content.json`.

### Skills

Edit `skills.groups`. Each group has a `label` and an `items` array of strings.

### Add or edit a project

Add an entry to `projects.items`:

```json
{
  "slug": "my-project",
  "title": "My Project Title",
  "category": "NLP",
  "description": "Short description.",
  "image": "/projects/my-project.jpg",
  "github": "https://github.com/leon-khan/my-project",
  "demo": "https://my-project.vercel.app"
}
```

Then add the image at `public/projects/my-project.jpg` (recommended: 600 × 400 px). Leave `"demo": ""` to hide the demo link.

---

## Replace the profile photo

Replace `public/profile.jpg` with your own photo. Recommended: 400 × 400 px square.

---

## Add your resume

Replace `public/resume.pdf` with your actual resume PDF. The "Download CV" button in the Skills section links to this file.

---

## Contact form setup

1. Go to [web3forms.com](https://web3forms.com) and create a free account.
2. Copy your access key.
3. Add it to `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here
   ```
4. On Vercel, add the same variable under **Project Settings → Environment Variables**.

Without the key the form renders with a friendly notice — the rest of the site works fine.

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add `NEXT_PUBLIC_WEB3FORMS_KEY` under Environment Variables.
4. Deploy — every push to `main` triggers an automatic rebuild.
