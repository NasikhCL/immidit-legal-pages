# immidit legal pages

The three immidit legal pages (Privacy Policy, Terms of Service, Refund & Cancellation) rebuilt as a small Next.js App Router project, so they can drop into the main site instead of living as static HTML.

The policy wording is unchanged: every sentence comes from the live pages at immidit.com/privacy, /terms and /refund, copied word for word. Only the shell changed (layout, typography, colours, spacing).

## Routes

| Route | File | Page |
| --- | --- | --- |
| `/privacy` | `app/privacy/page.tsx` | Privacy Policy |
| `/terms` | `app/terms/page.tsx` | Terms of Service |
| `/refund` | `app/refund/page.tsx` | Refund & Cancellation |

`/` redirects to `/privacy` (a small meta-refresh page written at build time by `scripts/postbuild.mjs`, plus a `_redirects` rule for hosts that read it, such as Cloudflare Pages). `app/not-found.tsx` covers everything else.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000/privacy
npm run build    # static export to out/
```

The build uses `output: 'export'`, so `out/` is a plain folder of HTML, CSS and fonts that any static host can serve. There is no server code, no database and no runtime dependency on immidit.com.

## How it is put together

- `components/LegalPage.tsx` is the shared shell: header with logo and Contact Us pill, title block with the "Last updated" line, a contents rail built from the section list, and the prose column.
- `lib/content.ts` and `lib/content.json` hold the page text as data (sections, sub-headings, key points, definition rows), so a wording change is a one-line edit rather than markup surgery.
- `app/globals.css` carries the design tokens.
- `public/fonts` and `public/assets` hold the three woff2 files and the logo/call icons, self-hosted so nothing loads from a third party.

## Where the design tokens came from

Everything was lifted from the current immidit.com home page and its stylesheet, not invented:

- Type: Figtree for body copy; Poppins 600 for the wordmark (17.593px) and Montserrat for the "care. immediately" tagline (7.3px).
- Brand gradient `#feb839 → #fe701e → #a01036` at 172deg, used for the page title.
- Navy `#10233d` for headings, ink `#2a1e19` for body text, hairline `#eaf0f7` for rules, cream `#fff9f3` for the "Key points" panel, `#285787` for links.
- Footer `#2a1e19` with `#b9b9c2` text at 13.5px.
- Container widths 576px / 1138px with 20px / 24px gutters; header 64px on phone, 96px on desktop, with the Contact Us pill.
- On desktop the contents rail takes 220px, the gap is 56px and the body fills the rest, about 79 characters at 16px. The title, the intro and the body all sit on that same column, so every right edge lines up.

Two places had no home-page precedent, so the closest existing pattern was used: the contents rail (a plain numbered list in link blue) and the "Key points" panel (the cream card with a small caps label and orange bullets).

## Notes on the source copy

Nothing was rewritten. A few things in the original copy are inconsistent and were left exactly as they are, because they are the owner's to fix:

- The privacy page gives an emergency number of 108 in one place and 112 in another.
- Two different WhatsApp numbers appear: +91 89290 89293 and +91 89290 89262.
- The footer mentions Google and Meta tags, while the privacy page names only the Meta Pixel.
- The terms page says payments are collected online at booking; the home page says "Pay after the visit, no payment to book".
