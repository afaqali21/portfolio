# Build my portfolio website

You are building my personal developer portfolio as a production Next.js site. Everything you need is in this folder:

- `portfolio-data.json`: all the content (intro, stats, experience, services, 21 projects, 2 case studies, 8 reviews, contact). Use it as the single source of truth. Don't invent any text, numbers, clients or reviews.
- `public/shots/*.jpg`: a homepage screenshot for every project (already referenced in the JSON).
- `public/Afaq-Ali-CV.pdf`: my CV for the "Download CV" buttons.
- `design-reference.html`: the approved design, written in a custom template format (`sc-for`, `sc-if`, `{{ }}` bindings). Don't run it. Read it for layout, spacing, colours and section order, and rebuild it in React.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Fonts via `next/font/google`: Geist (body), Geist Mono (labels, terminal, tags), Instrument Serif italic (accent words in headings)
- `next/image` for all screenshots
- No UI kit. Keep dependencies minimal.
- Deploy target: Vercel

## Design (match `design-reference.html`)

- Dark and premium. Background `#09090B`, cards `#111114`, borders `#222226`, body text `#FAFAFA`, muted text `#A1A1AA`.
- Accent colour `#9AA4FF`. Put it in one CSS variable so I can change it later.
- Subtle grid background in the hero. Rounded cards (16–20px). Pill-shaped buttons and tags.
- Section labels in mono with numbers: 01 Hello, 02 Experience, 03 Services, 04 Websites, 05 Case studies, 06 Kind words, 07 Contact.
- Headings: large, tight letter spacing. One word or phrase in Instrument Serif italic (e.g. "I build the *web* you click on.").

## Sections, in order

1. **Nav**: `afaq.ali` on the left. Links on the right: experience, websites, cv ↓ (downloads the PDF), contact →.
2. **Hero**:
   - Big heading from `intro`, then `introText`.
   - Buttons: "Open my websites ↓" (scrolls to the websites section), my email, and "Download CV ↓".
   - A terminal-style card `~/afaq/stats` showing whoami (Full-Stack Developer · Lahore), years (4+ since Oct 2022), websites built (20), and the stack list on two lines.
3. **Experience**:
   - Three cards from `experience`. The current one gets an accent border and a "Now" badge.
   - Below them, a stats strip with the 5 `stats` in one row on desktop.
4. **Services**: six cards from `services`, each with a number, title, text and a small mono tech line. Use a 3×2 grid on desktop.
5. **Websites**:
   - Heading "Click any site to *visit it live*".
   - Filter tabs: All 21 / Web app 1 / React / Next.js 10 / WordPress 8 / PHP 2.
   - Card grid. Each card is a link that opens the live site in a new tab. Each card has:
     - Fake browser chrome: three dots and the domain.
     - The screenshot, about 190px tall, `object-fit: cover`, `object-position: left top`.
     - The name, the category label and a "Visit site ↗" link ("Open app ↗" for the web app).
     - The `whatIDid` items as pill tags.
   - Cards lift slightly on hover. Respect `prefers-reduced-motion`.
6. **Case studies**: two large cards from `caseStudies`.
   - Screenshot on the left. On the right: kind, name, "The need", "What I built" (arrow bullets), "The result", stack tags and the link.
   - Stack the two halves on mobile.
7. **Kind words**: 8 review cards from `reviews`. Each shows a big serif opening quote mark, the quote, the name and the role. Use a 4×2 grid on desktop.
8. **Contact**:
   - Heading "Your website *could be next.*"
   - Email button, plus LinkedIn, GitHub and phone links.
9. **Footer**: name and year.

## Quality bar

- Fully responsive at 375px, 768px and 1440px. No horizontal scroll.
- Accessibility:
  - Semantic HTML with one `h1`.
  - Alt text on every image, e.g. "Homepage of the X website".
  - Visible focus states.
  - Colour contrast that meets WCAG AA.
- SEO:
  - Metadata title "Afaq Ali, Full-Stack Developer" and a meta description built from `introText`.
  - Open Graph tags.
  - `sitemap.ts` and `robots.ts`.
- Performance: Lighthouse 90+ on mobile. Lazy-load the screenshots below the fold.
- Put content types in `types.ts`. Import the data from the JSON file so I can edit content without touching components.

## Steps

1. Create the Next.js app and copy `public/` and `portfolio-data.json` in.
2. Build the sections as separate components.
3. Run it locally and check every link and filter tab.
4. Tell me how to push it to GitHub and deploy it on Vercel with my own domain.
