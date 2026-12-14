# Akolade Rokeeb Afolabi: portfolio

A static one-page portfolio: plain HTML, CSS and JavaScript. No build step, no framework, no dependencies except Google Fonts.

## For AI agents: read this first

Most content is data-driven. Do not rebuild what already exists. Check these before you add or change anything:

- **Projects are data, not markup.** The work cards, case-file popups and `Ctrl/⌘ K` command entries are rendered by `script.js` from the `PROJECTS` array in `projects.js`. To add or change a project, edit `projects.js` only. Do not hand-write cards in `index.html`.
- **"Also built" list** comes from the `ALSO` array at the bottom of `projects.js`.
- **Case-file content** is generated from each project's fields (`problem`, `built`, `result`, `sections`, `facts`). See the top of `projects.js` for the full example.
- **Artwork** is auto-generated when a project has no `art`. Custom SVGs live in the `ART` object in `projects.js` and are styled in `styles.css`.
- **Lab demos** (proxy, automation, wallet, Linux) are static markup in `index.html` with logic in `script.js`. They are demos with sample data, not live services.
- **Acotec chat** is a scripted assistant, not a live model. Its answers come from `CHAT_KB` in `script.js`. Keep the "Scripted demo" labels honest.
- **Theme** colours and fonts are CSS variables in `:root` at the top of `styles.css`.
- There is no build, no test suite and no package manager. To check a change, open `index.html` or run the local server below.
- Keep facts accurate. For example, the site says NairaEarn's formal security review is still pending.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure, copy, nav, hero, lab demos, contact and dialogs. |
| `styles.css` | Design system, layout, animation and responsive rules. |
| `script.js` | Interactions: reveals, demos, case dialogs, command menu, floating Acotec chat. |
| `projects.js` | **Project registry.** Work cards, case files and command-menu entries are generated from this file. |
| `assets/portrait.jpg` | Hero portrait. |
| `Akolade_Rokeeb_Afolabi_CV-1.pdf` | Downloadable résumé. |

## Add a new project

You only edit `projects.js`.

1. Open `projects.js` and find the `PROJECTS` array.
2. Paste a new object at the end of the array. Use a unique, short `id` slug.
3. Save the file and reload the page. The work card, case-file dialog and `Ctrl/⌘ K` command entry are created automatically.

Minimal example:

```js
{
  id: "my-new-project",
  title: "My New Project",
  category: "Web app",
  status: "2026",
  blurb: "One or two sentences about what it does and what you built.",
  tags: ["React", "Postgres"],
  live: "https://example.com" // optional
}
```

That alone gives you:

- a work card with automatic artwork;
- a case file with an overview;
- a command-menu entry.

### Add a richer case file

Use the optional problem/build/result fields:

```js
{
  id: "my-new-project",
  title: "My New Project",
  category: "Web app",
  status: "2026",
  blurb: "Card summary.",
  tags: ["React", "Postgres"],
  live: "https://example.com",
  problem: "The problem in one paragraph.",
  built: [
    "First thing you built.",
    "Second thing you built."
  ],
  result: "The result in one paragraph.",
  note: "An honest caveat." // optional
}
```

For full control, add `sections` instead:

```js
sections: [
  { h: "The problem", p: "…" },
  { h: "What I built", list: ["…", "…"] },
  { h: "Where it stands", p: "…" }
]
```

You can also override `facts` (the three small cards in the case file), `caseKicker`, `caseHero`, `mark`, `lede` and `link`.

### Custom artwork (optional)

Leave `art` out and the site generates a monogram/diagram card. To use your own, add an SVG string and an optional class:

```js
{
  // …
  art: `<svg viewBox="0 0 340 190">…</svg>`,
  artClass: "art-myproject"
}
```

Then style `.art-myproject` in `styles.css`. The six existing artworks are in the `ART` object at the top of `projects.js`.

### “Also built” list

The smaller list below the cards comes from the `ALSO` array at the bottom of `projects.js`:

```js
{ name: "Project name", meta: "What it is · Stack · Year" }
```

## Preview locally

```bash
cd portfolio-site
python3 -m http.server 8000
```

Open <http://localhost:8000>.

Opening `index.html` directly also works, because everything is a local file.

## Deploy

Upload the folder to any static host: Netlify Drop, Vercel, Cloudflare Pages or GitHub Pages. There is no build command and no output directory to configure; use the repository root.

## Editing notes

- Theme colours and fonts live in `:root` at the top of `styles.css`.
- Light theme is the default. The header button saves `theme=dark` in `localStorage` and sets `data-theme="dark"` on `<html>`. Dark styles are one block at the end of `styles.css`; `.demo-frame`, `.work-art` and `.case-hero` keep their light look on purpose.
- Keep CV facts accurate. The site intentionally states that NairaEarn’s formal security review is still pending. Avoid “live product”, “reconciled” and “risk check passed” claims.
- DirectShell is framed as open-source Linux testing, not a contract. Do not add contract dates or claim fixes without linked commits.
- Acotec is a scripted demo, not a live model. Keep the “Scripted demo” labels in the floating chat honest.
- The work grid is rendered by JavaScript from `projects.js`, so keep JavaScript enabled while previewing.
