# Dromcollogher Broadford Community Employment Scheme

Marketing website for the Dromcollogher, Broadford and Ashford/Raheenagh Community Employment schemes (West Limerick & North Cork).

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS 4** (with shadcn/ui-style components on top of `@base-ui/react`).

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run typecheck # tsc --noEmit
```

## Tech stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19, `@base-ui/react`, `class-variance-authority` |
| Styling | Tailwind CSS 4, shadcn/ui conventions, `lucide-react` icons |
| Language | TypeScript (strict), path alias `@/*` → `src/*` |

---

## Where the code lives

### App shell

| What | File | Notes |
| --- | --- | --- |
| Root layout | `src/app/layout.tsx` | HTML shell, `<body>` classes, **page metadata** (title/description/OpenGraph) and the **JSON-LD Organization structured data**. |
| Home page | `src/app/page.tsx` | The single route of the site. Imports and stacks the header, all home sections in order, and the footer. |
| Global styles | `src/app/globals.css` | Tailwind import, all **design tokens** (OKLCH colours, radius) in `:root` / `.dark`, and the `fade-up` keyframes used by animations. |
| Favicon | `src/app/favicon.ico` | Browser tab icon. |

### Home page sections — `src/components/home/`

Rendered top-to-bottom in the order listed in `src/app/page.tsx`.

| Section | File | Anchor | Content source |
| --- | --- | --- | --- |
| Hero (full-screen video) | `src/components/home/HeroSection.tsx` | `#top` | Inline copy; video `/hero_video.mp4`; hosts the weather widget |
| About the scheme | `src/components/home/AboutSection.tsx` | `#about` | Inline copy |
| Committee | `src/components/home/CommitteeSection.tsx` | `#committee` | `src/data/committee.ts` |
| Stories & updates | `src/components/home/StoriesSection.tsx` | `#stories` | `src/content/stories/*.mdx` via `src/lib/stories.ts` |
| Community groups | `src/components/home/CommunityGroupsSection.tsx` | `#groups` | `src/data/community-groups.ts` |
| Roles / placements | `src/components/home/RolesSection.tsx` | `#roles` | `src/data/roles.ts` |
| Resources | `src/components/home/ResourcesSection.tsx` | `#resources` | `src/data/resources.ts` |
| Contact | `src/components/home/ContactSection.tsx` | `#contact` | Inline copy, tel/mailto links, OpenStreetMap embed |

> To change the **order** of sections on the page, edit the component list in `src/app/page.tsx`. To change the **content** of a section, edit its component or its entry in `src/data/`.

### Layout — `src/components/layout/`

| What | File | Notes |
| --- | --- | --- |
| Sticky site header | `src/components/layout/SiteHeader.tsx` | Client component. Logo, nav links and the mobile menu toggle. The `links` array at the top defines the navigation. |
| Site footer | `src/components/layout/SiteFooter.tsx` | Logo (`/nc_logo.jpg`), tagline, "Back to top" link and copyright. |

### Shared components — `src/components/shared/`

| Component | File | Notes |
| --- | --- | --- |
| `SectionContainer` | `src/components/shared/SectionContainer.tsx` | Max-width + responsive page gutter wrapper used by every section. |
| `SectionEyebrow` | `src/components/shared/SectionEyebrow.tsx` | Numbered small-caps label that fades in on scroll via `IntersectionObserver`. |
| `AnimatedText` | `src/components/shared/AnimatedText.tsx` | Splits a string into characters and reveals them one by one (used in the hero headline). |

### UI primitives — `src/components/ui/`

shadcn-style components: `badge.tsx`, `button.tsx`, `card.tsx`, `separator.tsx`.

> `button.tsx` uses `render={<a href="..." />}` instead of `asChild` to render a link styled as a button.

### Data — `src/data/`

Plain TypeScript modules holding the content of each section. Edit these instead of the components when only text changes.

| File | Drives |
| --- | --- |
| `src/data/committee.ts` | Committee member cards (name, role, initials) |
| `src/data/community-groups.ts` | Community group cards (icon, tone, bullet list) |
| `src/data/roles.ts` | Placement/role rows |
| `src/data/resources.ts` | Resource cards and their links |

### Types & utilities

| File | Purpose |
| --- | --- |
| `src/types/index.ts` | Shared types: `CommitteeMember`, `CommunityGroup`, `Story`, `Role`, `ResourceLink`, `ResourceGroup`. |
| `src/lib/utils.ts` | Re-exports the `cn` class-name helper (from the `cn` package) used for conditional Tailwind classes. |

### Static assets — `public/`

| File | Used by |
| --- | --- |
| `dromcollogher-logo-transparent.png` | Header logo |
| `nc_logo.jpg` | Footer logo |
| `hero-background.jpg` | Hero video poster |
| `hero_video.mp4` | Hero background video |
| `employee-handbook.txt` | Downloadable resource in the Resources section |

### Weather widget

`src/components/home/WeatherWidget.tsx` renders a **weatherwidget.io** forecast for Dromcollogher inside the hero.

| Item | Value |
| --- | --- |
| Widget file | `src/components/home/WeatherWidget.tsx` |
| Used in | `src/components/home/HeroSection.tsx` (floating card, bottom-right of the hero) |
| Provider | `https://weatherwidget.io/w/` (third-party iframe) |
| Forecast page | `https://forecast7.com/en/52d34n8d91/dromcolliher/` |
| Days shown | 3 |

How it works: the component creates the iframe itself in a `useEffect` and passes the configuration (`label_1`, `label_2`, `days`, `theme`, `basecolor`, …) with `postMessage` once the frame has loaded — the same protocol used by weatherwidget.io's own `widget.min.js`. It also listens for the provider's `wwHeight` message and resizes the frame accordingly.

> The provider's own script is **not** used: it injects the iframe into the anchor, which React then discards during hydration (hydration mismatch), leaving the widget invisible. Creating the iframe in `useEffect` avoids that.

| Prop | Default | Effect |
| --- | --- | --- |
| `scale` | `0.55` | Visual scale of the iframe (`1` = native 150px height). |
| `className` | – | Size of the widget box, e.g. `h-[68px] w-full`. |

- **Resize the widget** → change the `scale` prop and the `h-[…]` class at the call site in `src/components/home/HeroSection.tsx`.
- **Show the "DROMCOLLIHER / WEATHER" heading** → set `label_1` / `label_2` in the config to non-empty strings (they are empty by default, which hides the heading).
- **Change the number of days** → set `days` in the config (`"3"`, `"5"` or `"7"`).

---

## Common tasks

- **Change the hero video or poster** → drop the new file in `public/` and update the `<video>` / `poster` in `src/components/home/HeroSection.tsx`.
- **Change colours or the theme** → edit the CSS variables in `src/app/globals.css` (`:root` for light, `.dark` for dark).
- **Add a nav link** → add an entry to the `links` array in `src/components/layout/SiteHeader.tsx` and give the target section a matching `id`.
- **Add a new section** → create it in `src/components/home/`, add it to `src/app/page.tsx`, and reuse `SectionContainer` / `SectionEyebrow` for consistent styling.
- **Update SEO tags** → the `metadata` export in `src/app/layout.tsx`.
- **Update contact details** → phone/email appear in `src/components/layout/SiteFooter.tsx`, `src/components/home/ContactSection.tsx`, and the JSON-LD block in `src/app/layout.tsx`.
- **Change the weather widget** → see the [Weather widget](#weather-widget) section above.
