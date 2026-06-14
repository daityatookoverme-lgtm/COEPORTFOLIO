# Arjun Verma — Premium Video Editor Portfolio

A luxury, cinematic portfolio website for a professional video editor. Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** — scroll animations, transitions, carousels
- **next-themes** — smooth light/dark mode toggle
- **lucide-react** — icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customisation Guide

### 1. Personal Info
Search and replace `Arjun Verma` / `Arjun` throughout the components, and update:
- `app/layout.tsx` — page title, meta description, OG tags
- `app/components/Navbar.tsx` — logo text
- `app/components/Footer.tsx` — name, email, phone, location
- `app/components/Contact.tsx` — email, phone, social links

### 2. Projects
Edit `app/data/projects.json`. Each project supports:
```json
{
  "id": "unique-id",
  "title": "Project Title",
  "category": "Brand Commercial",
  "client": "Client Name",
  "description": "Short description...",
  "thumbnail": "/projects/filename.jpg",
  "tags": ["Tag1", "Tag2"],
  "featured": true,
  "link": "https://youtube.com/..."
}
```
Place thumbnail images in `public/projects/`.

### 3. Testimonials
Edit `app/data/testimonials.json`. Place client photos in `public/testimonials/`.

### 4. Stats
Edit `app/data/stats.json` to update the client results numbers.

### 5. Videos
In `app/components/VideoShowcase.tsx`, replace `youtubeId` values with your real YouTube video IDs. You can also use Vimeo by updating the iframe `src` to `https://player.vimeo.com/video/VIDEO_ID`.

### 6. Contact Form (EmailJS)
In `app/components/Contact.tsx`, uncomment and configure the EmailJS send call:
```ts
import emailjs from '@emailjs/browser'

emailjs.send(
  'YOUR_SERVICE_ID',
  'YOUR_TEMPLATE_ID',
  { name: form.name, email: form.email, message: form.message, ... },
  'YOUR_PUBLIC_KEY'
)
```
Sign up at [emailjs.com](https://emailjs.com) to get your keys.

### 7. Colors & Theme
The entire color system lives in CSS variables in `app/globals.css`. Change `--accent` to match your brand color. The light/dark palettes are both defined there.

### 8. Fonts
Currently using **Cormorant Garamond** (headings) + **Manrope** (body). To change fonts, update the Google Fonts import in `app/layout.tsx` and the `font-family` values in `tailwind.config.ts`.

## Project Structure

```
app/
  components/
    Navbar.tsx        — Fixed nav with theme toggle + mobile menu
    Hero.tsx          — Full-screen landing section
    About.tsx         — Split-screen about section
    Services.tsx      — 8-card services grid
    Projects.tsx      — Filterable project showcase
    VideoShowcase.tsx — Video cards with modal player
    Results.tsx       — Animated stats + marquee
    Testimonials.tsx  — Auto/manual testimonial carousel
    Process.tsx       — 5-step workflow timeline
    WhyMe.tsx         — 5-card value proposition grid
    Contact.tsx       — Full contact form with budget picker
    Footer.tsx        — Elegant footer with nav + socials
    ThemeProvider.tsx — next-themes wrapper
  data/
    projects.json     — All project data
    testimonials.json — Client testimonials
    stats.json        — Results/stats numbers
  globals.css         — CSS variables, fonts, base styles
  layout.tsx          — Root layout + metadata
  page.tsx            — Section assembly

public/
  projects/           — Project thumbnail images
  testimonials/       — Client photos
```

## Build & Deploy

```bash
npm run build    # Production build
npm start        # Run production server
```

Deploy to **Vercel** with zero config — just connect the repo and push.

## License
Personal use. Replace all placeholder data with your own before publishing.
