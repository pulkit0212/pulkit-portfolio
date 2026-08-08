# Pulkit Sharma — Senior Android Developer Portfolio

> **Single source of truth.** All site content, design, SEO, and build steps come from this file only.  
> Do not create other `.md` planning files. Do not invent content not listed here.

---

## Contact

| Field | Value |
|-------|--------|
| Name | Pulkit Sharma |
| Role | Senior Android Application Developer (5+ yrs) |
| Email | pulkit.sharma88548@gmail.com |
| Phone | +91-7014586715 |
| GitHub | https://github.com/pulkit0212 |
| LinkedIn | https://www.linkedin.com/in/pulkit-sharma-137861126 |
| Location preference | Gurgaon & Pune |

---

## Positioning

Senior Android Developer specializing in end-to-end app development (0→1), MVVM/Clean Architecture, Jetpack Compose, and team leadership. Experience across E-commerce, Fintech, Healthcare. Currently SDE-II at Ginesys One (Retail ERP/POS), promoted to Team Lead within 3 months.

This is a **personal engineering portfolio**, not an agency, freelancer marketplace, or services company site.

---

## Content Rules

1. Never invent metrics, percentages, user counts, revenue, ratings, or outcomes not written in this file.
2. Use explicit `TODO` placeholders for anything missing (impact metrics, screenshots, challenge write-ups).
3. Do not add extra homepage sections beyond those listed under **Sections & Content**.
4. Do not add fake testimonials, client logos, or award badges.
5. Numbers that **are** allowed (already provided here): 5+ years, 12+ apps, promoted to Team Lead within 3 months, mentors 2 juniors, B.Tech CS Amity University 2020.

---

## Tech Stack for Site

- Framework: Next.js (App Router) + TypeScript
- Styling: Tailwind CSS
- Hosting: Vercel (static / SSG preferred)
- Dark mode: required (class-based toggle)
- Mobile-first, responsive
- Fast load time is a hard requirement
- **No heavy animation libraries** (no Framer Motion, no Lottie-heavy stacks)
- Icons: only if needed; prefer inline SVG or a light icon set later — do not add weight for decoration

---

## Design Direction

- **Body font:** Inter  
- **Heading font:** Space Grotesk  
- **Tech / code accents:** system monospace (`ui-monospace` / similar)  
- **Palette:** dark navy default + lime accent (`#c8f542`); light mode is warm paper + olive  
- **Avoid:** default purple/indigo SaaS gradients, neon glow, heavy glassmorphism, agency-marketing layouts  
- **Feel:** asymmetric editorial / product-dev tool (left rail nav) — not a centered template stack  
- **Dark mode:** default on first visit (toggle still available)  

### Token intent (implement in CSS)

| Token | Light | Dark |
|-------|--------|------|
| Background | off-white / slate-50 | near-black navy |
| Surface | white | slate panel |
| Ink (text) | slate-900 | slate-200 |
| Muted | slate-600 | slate-400 |
| Border | slate-200 | slate-800 |
| Accent | teal-600 | teal-300 |

---

## SEO / Meta

| Field | Value |
|-------|--------|
| Title | Pulkit Sharma — Senior Android Developer |
| Description | Senior Android Developer (5+ yrs) specializing in Kotlin, Jetpack Compose, MVVM/Clean Architecture, and shipping production apps across Fintech, E-commerce, and Healthcare. Open to Gurgaon & Pune. |
| Open Graph title | Same as Title |
| Open Graph description | Same as Description |
| Open Graph image | `/public/og.png` — **TODO: add 1200×630 image** |
| Favicon | `/app/favicon.ico` — **TODO: replace with personal favicon if desired** |
| Canonical URL | **TODO: set after first Vercel deploy** |
| Twitter card | `summary_large_image` |

Keywords (use lightly in metadata only — no keyword stuffing):  
Pulkit Sharma, Senior Android Developer, Kotlin, Jetpack Compose, Android Engineer, Gurgaon, Pune

---

## Assets Needed

| Asset | Path | Owner |
|-------|------|--------|
| Resume PDF | `/public/pulkit_5yrs_exp.pdf` | Added |
| Profile photo (optional) | `/public/avatar.jpg` | Pulkit adds manually |
| OG image | `/public/og.png` | **TODO** |
| Favicon | `/app/favicon.ico` | **TODO** if replacing default |
| Case study screenshots | `/public/projects/...` | **TODO** per project |

Resume CTA must link to `/pulkit_5yrs_exp.pdf`.

---

## Deployment

- **Repo:** https://github.com/pulkit0212/portfolio (or the GitHub repo connected to this local project)
- **Host:** Vercel project linked to that repo
- **Workflow:** push to `main` → auto-deploy via Vercel
- **Production URL:** **TODO — fill after first Vercel deploy**
- After URL is known: set `metadataBase` / canonical in Next.js metadata

---

## Analytics

- Prefer **Vercel Analytics** (`@vercel/analytics`)
- Add after first successful deploy (optional but recommended)
- Do not add heavy third-party trackers that hurt performance

---

## Sections & Content

Homepage sections **in this order only**:

1. Nav  
2. Hero  
3. Experience  
4. Case Studies  
5. Other Projects  
6. Skills  
7. About  
8. Contact  
9. Footer (minimal: name + year — not a content section)

---

### 1. Nav

- Brand: Pulkit Sharma  
- Links: Experience, Case Studies, Projects, Skills, About, Contact  
- Actions: Resume (`/pulkit_5yrs_exp.pdf`), dark mode toggle (when step 8 is done)  
- Sticky, compact, mobile menu required  
- Accessible: semantic `<nav>`, keyboard focus, Escape closes mobile menu  

---

### 2. Hero

**Eyebrow / role line:** Senior Android Developer  

**Headline (exact):**  
Senior Android Developer — Building scalable apps from 0 to 1, 5+ years, 12+ apps shipped across Fintech, E-commerce & Healthcare

**Supporting line (from Positioning):**  
End-to-end Android (0→1), MVVM/Clean Architecture, Jetpack Compose, and team leadership. Currently SDE-II at Ginesys One.

**CTAs:**
1. Resume → `/pulkit_5yrs_exp.pdf`  
2. GitHub → https://github.com/pulkit0212  
3. LinkedIn → https://www.linkedin.com/in/pulkit-sharma-137861126  
4. Email → `mailto:pulkit.sharma88548@gmail.com`  

No “Hire me” as primary CTA. No fake stats beyond the headline numbers above.

---

### 3. Experience

Use real data only. Timeline / ownership style — not generic resume dump cards.

#### SDE-II — Ginesys One, Gurgaon (May 2024–Present)
- Owns Android dev lifecycle for POS product line (retail ERP)
- Built MVVM + Jetpack Compose modules, reusable components
- Promoted to Team Lead in 3 months, mentors 2 juniors
- Modernized legacy Java → Kotlin + MVVM
- Shipped to Play Store w/ tablet + landscape support
- Implemented CI/CD pipeline for unit testing

#### Senior Android Developer — Appentus Technologies, Jaipur (Aug 2021–Apr 2024)
- Built 12+ apps across E-commerce, Fintech, Healthcare
- Migrated legacy Java apps to Kotlin, modular architecture
- Led small dev teams, mentored on clean code + testing

#### Android Developer — Kamakhya IT Solutions, Jaipur (Jan 2020–Apr 2021)
- Wireframes → functional prototypes
- Room DB, SQLite, custom local caching

---

### 4. Case Studies

Four expandable cards (or dedicated pages later).  
Each card must include: **Context / Role / Key decisions / Challenge / Stack**.  
Under each: `<!-- TODO: add impact metrics -->`  
Do not invent impact. Screenshots: TODO until files exist under `/public/projects/`.

### 4.1. Artivaa AI
**Role**: End-to-end ownership, built from scratch (Android + Jetpack Compose)
**Decisions**: Chose Compose with a state-driven UI → ViewModel → Repository/API 
flow, keeping UI purely for rendering state while business logic stayed separate. 
Learned Compose mid-project while shipping a real product.
**Challenge**: Integrating the AI meeting workflow — bot joins/initiates meetings, 
captures conversation, generates transcript — required managing async state across 
mobile app, backend, and AI system simultaneously (loading/error/success states, 
lifecycle-aware coroutine work).
**Demonstrates**: End-to-end ownership, fast technology adoption, AI integration, 
product thinking.

---

### 4.2. Warehouse & Inventory Management App
**Role**: Modernized an existing Java production codebase — new modules, 
architecture improvements, incremental migration (not a rewrite)
**Decisions**: Introduced Kotlin for new modules, Coroutines for async ops, and 
Room for local persistence — while keeping the existing Java codebase stable 
and shippable throughout.
**Challenge**: Built a scanning module that stays fast and responsive under 
continuous, repeated barcode scans — handling correct product ID, local data 
writes, and UI responsiveness without blocking the user. Did this while 
introducing modern patterns into legacy code without destabilizing existing 
functionality.
**Demonstrates**: Legacy modernization, Kotlin migration, performance tuning, 
real-world warehouse workflow.

---

### 4.3. Hoofzy
**Role**: Built from scratch — screens, APIs, app flows, end-to-end delivery
**Decisions**: Established a clean UI → ViewModel → Repository → API architecture 
from day one rather than putting business logic in UI components, since I was 
setting technical direction with no existing codebase to follow.
**Challenge**: Diagnosing whether bugs were architectural or implementation-level, 
and solving each in a way that stayed maintainable as features were added — 
while shipping to a fixed timeline.
**Demonstrates**: End-to-end development, ownership, problem-solving under 
delivery pressure.

---

### 4.4. PH7
**Role**: Feature development, API integration, Agora real-time calling integration
**Decisions**: Integrated Agora for audio/video calling instead of building a 
communication layer from scratch — isolated call lifecycle (join/leave, 
connection state, permissions) from the rest of the app so it could be managed 
independently.
**Challenge**: Handling real-time call states (connecting, connected, 
disconnected, permission failures, network drops, lifecycle changes) reliably — 
problems that don't show up in typical API-driven apps. Also drove performance 
improvements across the app.
**Demonstrates**: Real-time communication, third-party SDK integration, 
lifecycle management, performance optimization.

### 5. Other Projects

Compact grid — name, one-line description, stack, optional links. **No** full case-study treatment.

| Project | Description | Stack |
|---------|-------------|--------|
| Nearhud | Social network for neighborhoods | Java, Kotlin, Google Maps, Firebase |
| Basket Ninja | Smart shopping w/ barcode scan, voice search | Java, Firebase, SQLite, Payment Gateway |

Links: TODO if public repos/store listings exist.

---

### 6. Skills

Grouped lists — **not** a flat tag cloud.

- **Core:** Kotlin, Java, Jetpack Compose, MVVM, Clean Architecture, Multi-Module  
- **Systems:** Coroutines, RxJava, Room, Retrofit, Hilt, CI/CD, Firebase  
- **Payments / Integrations:** Razorpay, Stripe, PayPal, PineLabs, Mswipe, Agora SDK  
- **Leadership:** Team Lead, Mentorship, Agile/Scrum, Code Reviews  

Android remains the center of gravity; web/backend skills are not the primary identity.

---

### 7. About

Short, human bio (use this substance — polish wording in UI, do not invent facts):

5+ years Android development. B.Tech CS, Amity University (2020). Based in Gurgaon; open to Gurgaon & Pune. Promoted to Team Lead within 3 months at current role. Passionate about scalable architecture and mentoring.

Optional avatar: `/public/avatar.jpg` when provided — do not use stock photos.

---

### 8. Contact

- Email: pulkit.sharma88548@gmail.com  
- Phone: +91-7014586715  
- LinkedIn: https://www.linkedin.com/in/pulkit-sharma-137861126  
- GitHub: https://github.com/pulkit0212  

**No contact form.** No Calendly unless explicitly added later to this file.

---

## Build Order

| Step | Task | Status |
|------|------|--------|
| 1 | Set up Next.js + Tailwind skeleton (fonts, tokens, SEO metadata shell, `lib/site.ts`) | Done |
| 2 | Build Hero + Nav | Done |
| 3 | Build Experience section | Done |
| 4 | Build Case Studies section (4 expandable cards) | Done |
| 5 | Build Other Projects grid | Done |
| 6 | Build Skills section | Done |
| 7 | Build About + Contact (+ minimal footer) | Done |
| 8 | Dark mode toggle | Done |
| 9 | Responsive QA pass (mobile-first) | Done |
| 10 | Performance pass (Lighthouse 90+) | Done |
| — | Add Vercel Analytics after deploy | Optional |
| — | Pulkit drops `og.png`, screenshots (`pulkit_5yrs_exp.pdf` done) | Manual |

---

## Implementation Guardrails for Cursor

- Read this file before every build step.  
- Prefer Server Components; client components only for nav menu, dark mode, expandable case studies if needed (`<details>` preferred for zero-JS expand).  
- Keep components small and reusable under `components/`.  
- Centralize copy/constants in `lib/` sourced from this plan.  
- Ship one build-order step at a time unless the user asks for more.  
- After each step: `npm run build` must pass.  

---

## Open TODOs (Pulkit)

- [x] Add `/public/pulkit_5yrs_exp.pdf`  
- [ ] Add `/public/og.png` (1200×630)  
- [x] Add case study Role / Key decisions / Challenge text for all 4 projects  
- [ ] Add impact metrics only if real and verified  
- [ ] Add project screenshots under `/public/projects/`  
- [ ] Optional `/public/avatar.jpg`  
- [ ] Confirm GitHub repo name + connect Vercel  
- [ ] Fill production URL + canonical after deploy  
