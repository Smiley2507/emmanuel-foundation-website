# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing site for the Jeannine & Emmanuel Foundation (Rwanda non-profit). Next.js 16 App Router, Tailwind v4, Framer Motion, next-intl, Sanity CMS, Flutterwave donations.

## Commands

- `npm run dev` / `npm run build`: both pass `--webpack` on purpose (Turbopack is not used); keep the flag.
- `npm run typecheck` / `npm run lint` / `npm run build`: what CI runs (`.github/workflows/ci.yml`); lint is currently clean (0 warnings), keep it that way. There is no test suite; verify UI changes on the dev server.
- Node 22+ (`.nvmrc`, `engines`).
- Copy `env.example` to `.env.local` for the Sanity and Flutterwave keys.

## Architecture

- **i18n**: every page lives under `src/app/[locale]/` (`en`, `fr`, `rw`; default `en`). Locales are defined in `src/i18n/routing.ts`; strings are in `src/messages/{en,fr,rw}.json`. Any new copy goes into all three files under the same key. For internal links use `Link`/`redirect`/`usePathname` from `@/lib/navigation` (locale-aware), not `next/link`.
- **Middleware** is `src/proxy.ts` (Next 16 renamed `middleware.ts` to `proxy.ts`). Its matcher excludes `api`, `_next`, `studio` and files with extensions; new non-localized routes must be added there.
- **SEO metadata**: `src/lib/metadata.ts` builds localized title/description + canonical + hreflang (`pageMetadata`, or `metadataFor(namespace, path)` using `header_title`/`header_subtitle`). Client pages get it from a tiny server `layout.tsx` in their segment (see `about/layout.tsx`). Alt text and aria-labels live in the `A11y` messages namespace.
- **Rendering**: the layout's `generateStaticParams` + `setRequestLocale` make pages static per locale; any new server page must call `setRequestLocale(locale)` too, or it falls back to dynamic rendering.
- **Sanity**: Studio is embedded at `/studio` and loads `sanity.config.ts` with the schemas in root `sanity/schemaTypes/`. Site code uses `@/lib/sanity/*` only (client, `getImageUrl`, GROQ queries, and `types.ts`, which must match the query projections; pass them as `client.fetch<T>`). All post listings render `components/blog/PostCard`. Sanity fetches are wrapped to return `[]` on failure so the build works without Sanity env; keep that when adding fetches. Blog pages use ISR (60s revalidate).
- **Images**: use `next/image` with `fill` + `sizes` (parent must be `relative`). For `object-cover` images in tall containers, `sizes` must cover the cropped width, not just the viewport (see `HeroSlideshow`). `cdn.sanity.io` is allowed in `next.config.ts`.
- **Donations**: `src/components/donate/` runs the Flutterwave client flow (`NEXT_PUBLIC_FLW_PUBLIC_KEY`); the success page (`donate/success/page.tsx`, a server component) verifies `transaction_id` + `tx_ref` with Flutterwave via `verifyDonation` in `src/lib/flutterwave.ts` (`FLW_SECRET_KEY`) before thanking the donor. Nothing is persisted. Amounts are in RWF.
- **Accessibility conventions**: CTA links put the `btn-*` class on the `Link` itself (never a `<button>` inside a link). Framer animations respect reduced motion via `<MotionConfig reducedMotion="user">` in the layout. The contact form posts to FormSubmit's AJAX endpoint and shows the result inline (`contact/page.tsx`).
- **Programmes**: 7 programmes (`Projects.p1…p7` long copy, `FocusAreas.area1…7` short copy). `FocusAreas` is the shared 7-card grid (home + top of Programs page) linking to section anchors `/projects#p1…#p7`. Contact links can preselect the form subject with `?subject=donation|partnership|volunteering|media|general`.
- Shared animation variants (`fadeUp`, `fadeIn`, `staggerContainer`) are in `src/lib/animations.ts`; `cn()` (clsx + tailwind-merge) is in `src/lib/utils.ts`.

## Content rules

`Content update phase1.md` is the client-approved copy reference (`[KEEP]`/`[REPLACE]`/`[ADD]`/`[REMOVE]` per page). Its global rules apply to all copy:
- Full name is "Jeannine & Emmanuel Foundation".
- Tagline: "Driven by Compassion. Empowering Communities. Creating Lasting Impact."
- The foundation is newly established: use aspirational language instead of numeric impact stats (no "10,000+ trees" style figures).
- The nav label is "Programs", not "Projects" (the route is still `/projects`).

Design tokens: primary deep blue `#1e3e8a`, secondary amber `#fbbf24`, accent cyan `#38bdf8`; Fraunces for headings, DM Sans for body (loaded via `next/font` in `[locale]/layout.tsx`, exposed as `font-heading` / `font-sans`).
