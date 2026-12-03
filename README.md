# Colin O'Neill — Portfolio (v2)

Next.js 16 · React 19 · Tailwind CSS 4 · MDX · TypeScript

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

## Where things live

| Path | What it is |
| --- | --- |
| `styles/tokens.css` | **Design tokens.** Primitives (raw colors, radii) → semantic roles (`bg`, `fg-muted`, `accent`, `border`, `rounded-card`…). Default Tailwind colors are disabled, so only these roles exist as utilities (`bg-accent`, `text-fg-muted`). Restyle the site here. |
| `lib/projects.ts` | **Project registry.** Title, summary, company, year, category, cover/hero images, role, tools. Drives the homepage grids, carousel (`feature`), case-study headers, and "Other case studies". |
| `content/work/<slug>.mdx` | **Case study body.** Markdown plus the blocks below. |
| `mdx-components.tsx` | Markdown styling + the blocks available in every `.mdx` file. |
| `components/case-study/` | `CaseStudyHeader`, `Section`, `Columns`, `Steps`/`Step`, `Figure`, `Video`, `RelatedProjects` |
| `components/site/` | `Header`, `Footer` (shared by every page) |
| `components/ui/Button.tsx` | `Button`, `ButtonLink` |
| `lib/site.ts` | Name, URL, nav links, social links, resume path |
| `app/actions.ts` | Contact form server action (Resend) |

## Add a case study

1. Add an entry to `projects` in `lib/projects.ts` with a new `slug`.
2. Create `content/work/<slug>.mdx`.
3. Put images in `public/<folder>/`.

## Case-study blocks (MDX)

```mdx
<Section eyebrow="Problem" title="Patients avoid the nearest ER">

Regular **markdown** paragraphs and lists.

<Figure src="/edwtproject/Current.png" alt="Current site" caption="Optional caption" />

</Section>

<Columns>
<div className="space-y-6">

Text column (leave blank lines around markdown inside JSX).

</div>
<Figure src="/path/to/image.png" alt="..." />
</Columns>

<Steps>
  <Step n="01" title="Define">Short description.</Step>
</Steps>

<Video src="/pocketwatchproject/PocketWatch.mp4" label="App walkthrough" />
```

`Figure` reads image dimensions automatically; just give `src` and `alt`.

## Environment variables

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends contact-form email |
| `CONTACT_TO_EMAIL` | Inbox that receives contact-form messages |

Set both locally in `.env.local` and in Vercel → Project → Settings → Environment Variables.

## URLs

Case studies live at `/work/<slug>`. Old v1 URLs (`/projects/edwtproject` etc.) permanently redirect, configured in `next.config.ts`.
