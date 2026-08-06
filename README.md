# Nu Terra

Natural wall finishes for Portland metro and Vancouver, WA.
Next.js 16 (App Router), React 19, TypeScript, Tailwind.

## Running it

```bash
npm run dev
```

Then open http://localhost:3000

### Node

Node v24.19.0 (LTS) lives at `~/.local/node`, a userland install with no admin
rights involved. `~/.zshrc` puts it on your PATH, so a new terminal already has
`node` and `npm`.

`dev.sh` is a launcher that hardcodes that Node path. It exists because
Turbopack spawns helper `node` processes and needs `node` on PATH in the
*server's* own environment, which is not guaranteed to inherit `$HOME`. If you
ever move the Node install, update the path in `dev.sh`.

## Where things live

```
app/                    routes (App Router)
  page.tsx              home
  finishes/[slug]/      lime, roman-clay, microcement. One template.
  areas/[slug]/         portland-or, vancouver-wa. One template.
  services/  about/  contact/  journal/
  api/inquiry/          contact form handler
components/             18 shared components
content/                ALL COPY LIVES HERE. Edit text without touching JSX.
  site.ts               phone, email, hours, nav, social
  finishes.ts           the three finishes, colors, FAQs
  areas.ts              service areas and local housing notes
  images.ts             image manifest, split into work vs scene
  testimonials.ts       client quotes
```

**Editing copy:** change `content/*.ts`, not the page files. Adding a fourth
finish or a new neighborhood page is a data entry, not a new file.

## Before launch

1. **Add `RESEND_API_KEY`** so the contact form sends. Copy `.env.example` to
   `.env.local`, get a free key at resend.com (3,000 emails a month, no card
   required), and paste it in. Add the same variable to the host environment
   for production. Until it is set, the form falls back to opening a prefilled
   email to `Ryan@nuterrafinishes.com`, so no lead is lost, but the seamless
   path needs the key.
2. **Set the real domain.** `site.url` in `content/site.ts`. Metadata,
   canonicals, sitemap, and robots.txt all derive from it.
3. **Verify the sending domain in Resend** and set `INQUIRY_FROM`, so inquiries
   arrive from your own address rather than the Resend sandbox sender.

## Typography

Display is **Marcellus**, body is **Jost**, both self-hosted through
`next/font`, so the site makes no external font requests at runtime. To swap in
a licensed face such as Soria or Bosch Display: drop the woff2 files in
`app/fonts/`, switch `next/font/google` to `next/font/local` in
`app/layout.tsx`, and keep the `--font-display` variable name. Nothing else has
to change.

## Imagery, and why the split matters

`content/images.ts` divides every image in two:

- **`work[]`, in `public/img/work/`.** Photographs of jobs Nu Terra actually
  completed, from the Google Business Profile. These are the *only* images
  allowed under headings that claim our work, meaning "Recent work" and
  "Selected projects". They render exclusively through `<WorkGrid>`.
- **`scene{}`, in `public/img/scene/`.** Reference renders, for atmosphere
  only: hero backdrops and illustrations of what a material looks like in a
  kind of room. **Never caption one as a Nu Terra project and never put one in
  a work grid.** That would be a false claim about work performed.

Area pages deliberately say "Recent work" rather than "Recent work around
Portland", because we do not yet know which job was in which city. Add
locations to the `work[]` captions and the heading can become area specific.

## Assets

**Hero video** is live at `public/video/hero.mp4` (1280x720, 6.5s, 5.7MB) with
`hero-poster.jpg`. Transcoded from the 4K source using macOS `avconvert`, since
there is no ffmpeg on this machine:

```bash
avconvert -s "hero video.mov" -p Preset1280x720 -o public/video/hero.mp4 --replace --multiPass --duration 6.5
```

The poster is mandatory. Without it the hero has no LCP candidate until the
video finishes decoding.

**Photographs** are all wired. To add more, drop the file in the correct folder
per the split above, add an entry to `content/images.ts`, and write alt text
that describes the room and the light, for example "Lime plaster in a Portland
living room, late afternoon light", never just "wall finish".

## SEO already wired

- Per-page titles, descriptions, canonicals, and OG tags
- `LocalBusiness` JSON-LD sitewide, plus `Service` and `FAQPage` on each finish
  page and `FAQPage` on services
- `sitemap.xml` and `robots.txt` generated from the content files
- **No `Review` or `AggregateRating` schema**, deliberately. Do not add it until
  real reviews exist, because fabricated review markup earns a manual action
  from Google.

## Design tokens

Colors, type scale, and spacing live in `tailwind.config.ts`. The reusable
classes (`.h-display`, `.h-section`, `.h-card`, `.eyebrow`, `.shell`,
`.prose2`) are in `app/globals.css`.

There is exactly one motion effect, a fade-up on scroll, in
`components/Reveal.tsx`. It reveals an element when it intersects the viewport
**or** when it is already scrolled past, which matters for anchor deep links
and browser scroll restoration. It respects `prefers-reduced-motion`, and a
`<noscript>` rule in the layout keeps everything visible without JavaScript.

Full spec and content rationale: `docs/00-BUILD-SPEC.md`.

`AGENTS.md` and `CLAUDE.md` are generated by `next dev` itself, not by us.
