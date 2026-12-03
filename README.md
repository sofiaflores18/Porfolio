# Sofia Flores’ portfolio

A static Astro portfolio with TypeScript, Tailwind CSS, and local fonts, photographs, pressed flowers, and video. The app starts at this repository’s root.

## Run locally

Use Node 22.19 or later in the 22.x line. The project’s `.nvmrc` selects 22.21.0. On this Windows machine, `nvm use 22.21.0` selects the installed version.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. To check the source and preview the production files, run the following commands.

```sh
npm run check
npm run build
npm run preview
```

## Update content

| Content | File or directory |
| --- | --- |
| Biography, portrait caption, and education | `src/data/about.ts` |
| Email, GitHub, LinkedIn, and résumé destination | `src/data/contact.ts` |
| Downloadable résumé | `public/files/sofia-flores-resume.pdf` |
| Portrait | `public/images/portrait.webp` |
| Roles, dates, descriptions, and role anchors | `src/data/experience.ts` |
| Skill categories and links to evidence | `src/data/skills.ts` |
| Project write-ups | `src/content/projects/*.md` |
| Project images and video | `public/images/projects/` |
| Colors, layout, paper grain, and breakpoints | `src/styles/paper.css` |

For a new project, copy a Markdown file and give it a new filename. The filename becomes the slug at `/projects/<slug>/`. Set its `order`, title, summary, tools, and contribution. Use level-two Markdown headings for the problem, technical approach, and results or status. The layout groups each heading with its paragraphs, lists, or tables. The collection schema lives in `src/content.config.ts`.

A project with `media` appears as a mounted print. The other projects appear in the lined text index. Media paths start with `/images/projects/`. Use `detailSrc` and `detailAlt` for a different detail-page image, or `video` for a local recording with `src` as its poster. Set `repository` when a public project link is available.

## Personal assets and sources

The portrait is an example cropped from the supplied About mockup. To personalize it, replace `public/images/portrait.webp` with a near-square or slightly vertical photo and update `portraitAlt` in `src/data/about.ts`. The scalloped mount, clip, tape, and flowers are separate elements.

The local PDF and contact links come from `Sofia_Flores___Resume_2026.pdf`. Dates are optional in the experience data. UCF Web Operations, the simulation research, and the combined teaching assistant / Supplemental Instruction entry currently have no supplied date range. The GRPO, Fast Image Search, and MovieLens write-ups currently have no supplied public repository URL.

The original Stitch export and all reference images are in `C:\Users\hello\Downloads\stitch_scrapbook_portfolio_website\stitch_scrapbook_portfolio_website`. Building the site only requires this repository. The palette uses the sampled Lemon Chiffon Dream swatch, `#F6DDA5`. Three locally bundled botanical cutouts are in `public/images/botanicals/`.

The Zero Shot Balancer video and results come from the calibrated control run documented in the project’s `src/machine_learning/experiments/STR-118/README.md`. The Phaser index uses the exported illustration; its case study shows the running Riverside Bend simulation and references `experiments/maps/report.md`. ParkPilot’s screen shows a draft Yosemite itinerary. Digital Wardrobe’s classification counts come from `ml-server/evaluate_clip/eval_out/predictions.csv` in that project. Font licenses ship in `public/fonts/`.

## Vercel Hobby settings

| Setting | Value |
| --- | --- |
| Root Directory | Repository root (`.`, locally `C:\Users\hello\Porfolio`) |
| Framework Preset | Astro |
| Node.js Version | 22.x |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

The build emits static HTML for the four navigation destinations and each individual project. All assets are served with the site. No environment variables, API keys, functions, or database setup are required. [Astro’s Vercel deployment guide](https://docs.astro.build/en/guides/deploy/vercel/)
