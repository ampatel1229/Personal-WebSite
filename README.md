# Aman Patel’s portfolio

This is a Next.js App Router site with TypeScript, React, Tailwind CSS, Motion, GSAP ScrollTrigger and SVG. It runs with Node.js and npm. Use Node 22 LTS or 24 LTS for deployment.

## Run locally

Open Terminal in this directory. Dependencies are already installed on the original Mac. On a fresh checkout, run `npm ci` first.

```sh
npm run dev -- --hostname 127.0.0.1
```

Open [the site](http://localhost:3000) or [the editor](http://localhost:3000/admin). A separate preview started on port 3129 uses [this link](http://localhost:3129) and [this editor](http://localhost:3129/admin). Stop a running server in its terminal with Control-C.

For a production check, stop the production preview and run the following commands.

```sh
npm run lint
npm run typecheck
npm run build
npm run start -- --hostname 127.0.0.1
```

## Edit and publish

Visit `/admin` and sign in. Pick a section, change fields, expand entries and use the arrows to reorder them. **Publish changes** saves every section together. Reload the public page to see the result. **Discard** returns to the last saved version. Use one editor tab at a time. The last publish replaces the full content snapshot.

- **Profile** contains contact details, roles, introduction, locations and the short availability message. Edit **Opportunities** too when the internship season changes.
- **Projects** contains the main project cards. Click **Add entry**, expand the new item and complete its fields. Enter one category or tool per row. Choose a matching illustration, or use the generic trend chart. Choose **Confidential** to remove the source link from both the card and its detail view. An empty public Source uses the profile link. Add a GitHub URL only for a verified repository or folder. Categories supply the filters. Healthcare, financial and statistical labels are shown on cards without separate filters. The first five entries get wide layouts on desktop. NFL mode promotes the football comparison ahead of the racing comparison when both are featured.
- **Beyond the Data** controls the personal F1 and football notes, favorite driver, constructor and team. Older backups load defaults for this section.
- **More Projects** is the compact collection. Each entry needs a source link.
- **Export backup** downloads the last saved data as JSON. **Load backup** opens that file as an editable draft. Review it and publish when ready. Use this to transfer content from local development to a separate hosted installation. Back up before replacing a draft or changing the content schema.
- The original defaults live in `data/profile.ts`, `data/experience.ts`, `data/skills.ts` `data/sports.ts` and `data/projects.ts`. Validation lives in `lib/schema.ts`. Published content takes precedence over those defaults. Local saves use `.portfolio/content.json` unless Redis is configured. To return to file defaults locally, stop the server, move that JSON file to a backup location and restart. Redis uses the key `portfolio:v1`. Keep preview and production storage separate.

## Login configuration

The original working folder has a private `.env.local` with a username, a salted scrypt password hash and a random signing secret. No plaintext password is needed in the source or browser bundle. Keep `.env.local` and `.portfolio` private and out of source control. The admin cookie lasts four hours. After eight sign-in attempts in five minutes, wait for the rate limit to reset.

To set or rotate credentials in **zsh on macOS**, run this from the project folder. Use a unique production password that has never appeared in a chat. The prompt hides password entry. The username accepts letters, digits, underscores, dots and hyphens.

```zsh
read "portfolio_user?Admin username: "
read -s "portfolio_password?New password: "
printf '\n'
printf '%s\n%s\n' "$portfolio_user" "$portfolio_password" | npm run admin:setup
unset portfolio_user portfolio_password
```

Restart Next.js after changing credentials. The script rotates the signing key, invalidating previous sessions after restart. Update all four ADMIN variables in any deployment that needs the new credentials and redeploy.

## Assets and styles

- Replace `public/resume/Aman-Patel-Resume.pdf` with a new PDF of the same name. Rebuild and verify the download. The starting file is the supplied State Street Alpha version.
- Replace `public/aman-patel.png` with a square portrait to update the hero. Next.js serves responsive versions. The header uses the profile name.
- Edit the palette in `app/globals.css` and `app/sports.css`. The three main charts use local data. The other project card illustrations are labeled. Technical logo paths come from Simple Icons.
- Update metadata in `app/layout.tsx` and the social card in `app/opengraph-image.tsx` if the professional positioning changes.

## Sports modes and data

F1 is the default. Each browser remembers its selection under `portfolio-mode` in local storage. The switch changes the header, portrait art, bottom trace, highlights, project order, sports panels and contact background. Visitors can explore both sports in either mode. The website does not require a live sports API.

Securify and MSP use fictional examples in `components/ProjectDemos.tsx`. The previews run locally in the browser and contain no client records.

The three analytics previews in `components/ProjectCharts.tsx` read `data/samples.json`. The chart and evidence are tied to the project's Visual selection. Reserve Formula 1, Football and Emergency room for these specific projects. Change the data, source captions and case study text together when replacing those projects.

- F1 uses the local FastF1 dashboard cache for Bahrain and Australia 2024. Each driver's fastest race lap is sampled at 161 equally spaced fractions of elapsed lap time. Positions are normalized for display. Speeds are interpolated and rounded to km/h. Equal time fractions need not represent identical distances. Compound sequences and pit-in laps determine stint lengths. The replay runs faster than real time.
- Football uses [nflverse play-by-play](https://github.com/nflverse/nflverse-data/releases/tag/pbp) for `2025_06_PHI_NYG`. The 146 retained rows have a recorded play type and a post-play home win probability, excluding no-play rows. The chart pairs the post-play score with that estimate rounded to one decimal percent. The clock is the play's recorded time. Route diagrams are teaching examples. The screenshots are from the original InteliNFL project.
- ER compares the two models in the project's saved evaluation file. The main chart uses aggregate errors and R² on the 20% test split. See the original feature importance plot in the detail view. No patient rows or trained models are included.

## Deploy to Vercel

1. Put the project in a private Git repository or import it with Vercel CLI. Keep the ignored files private. The public page and résumé include the supplied email and telephone number. Review them before making the site public.
2. Import the project in Vercel with the Next.js preset, default build command and this directory as the project root. No static export is needed.
3. Set `SITE_URL` to the full HTTPS production origin for metadata, robots and the sitemap. Otherwise the site uses Vercel’s production URL, then localhost for development.
4. For the editor, connect an Upstash Redis database. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as server environment variables. Use a dedicated database per deployment environment. The token needs read and write access. Configure `ADMIN_USER`, `ADMIN_SALT`, `ADMIN_HASH` and `ADMIN_SECRET` from the generated private environment file. Never prefix these names with NEXT_PUBLIC. Without Redis on Vercel the public site uses file defaults and the editor stays disabled.
5. Deploy and verify `/`, `/admin`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image` and the PDF. To migrate existing local edits, use **Export backup** locally and **Load backup** on the hosted editor, then publish. Check the changes in a signed-out window and sign out of the editor.

A local publish affects only its configured storage. No hosting account, live Redis database or public deployment is created by this project.
