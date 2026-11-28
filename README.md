# Tarini Jalagam

A static Astro editorial portfolio with a Markdown writing archive. It uses TypeScript, plain CSS, and locally hosted Newsreader and Manrope fonts.

## Run locally

Use Node.js 24, the version used by the GitHub Actions workflow. From this folder:

```sh
npm ci
npm run dev
```

Open the URL Astro prints, usually `http://localhost:4321/`. Check and preview the production version with:

```sh
npm run check
npm run build
npm run preview
```

## Prepare the portfolio for launch

- Add three or four verified pieces, with exact titles, short descriptions, publication or competition details, dates where known, and original URLs or text cleared for posting.
- Confirm the Tech Trek title, credit, status, date if known, and link. A local record is in `drafts/translating-the-future.md`.
- Set `email` in `src/site.ts` to a professional address approved for public use. This turns on the footer and About contact links.
- Optionally place an approved portrait in `public/images/` and fill in its path and alt text in `src/site.ts`. The default About page uses text only.

## Add an article

1. Draft in the ignored `drafts/` folder or another private location.
2. Once the listing and any accompanying text are cleared for public use, create `src/content/writing/short-article-slug.md`. The filename becomes part of the URL for pieces hosted here. Keep it stable once shared.
3. Fill in the frontmatter below, replacing the title and description and choosing accurate metadata. Omit optional fields that are unknown.
4. Set all three public-release fields as shown after approval. Set `featured: true` for pieces to consider for the homepage, which displays up to four newest featured entries. Check the local build before committing.

```yaml
---
title: "Exact article title"
description: "A brief description of the piece."
date: "2026-11-29" # Optional. Use a verified date or a quoted four-digit year.
category: "Politics & Policy"
type: "Published Journalism"
publication: "Publication or competition name" # Optional
publicationStatus: "Published"
featured: false
draft: false
visibility: "public"
permissionStatus: "granted"
---
```

Use one topic from **Politics & Policy**, **Law & Society**, **Technology & Research**, and **Essays**. Separately, choose **Published Journalism**, **Competition Essay**, **Independent Commentary**, or **Research** as the writing type.

Use the verified editorial status **Published**, **Submitted**, **Unpublished**, **Awarded**, or **Self-published**. This status describes the piece's history. The three release fields control whether the site includes it. If a competition submission has multiple verified milestones, use the status that best describes its current state and clarify any other relevant milestone in the description.

For a link to a publication, set `externalUrl` to its exact `https://` address and leave the Markdown body empty. Both archive links go directly to the source. For a piece cleared to appear here, omit `externalUrl` and write the article below the closing `---`. You can also set an optional `subtitle`. Use Markdown footnotes (`[^1]` and `[^1]: Source details.`), normal citation links, or a `## References` heading. The article page adds the byline, category, status, credit, and related pieces when available.

Public routes, listings, and the sitemap use the same release checks. Keep original drafts, unapproved text, and sensitive data outside Git history. GitHub repository visibility and the built website are separate. Before committing, check `git status --short --ignored` and `git diff --cached --name-only`. Commentary appears in navigation and at `/commentary/` after the first approved entry of that type.

## Deploy on GitHub Pages

1. Sign in to GitHub. The deployment uses the public repository `TJalagam/tjalagam.github.io`. To set up a new account-level site, create an empty **Public** repository named `YOUR-USERNAME.github.io`, using lowercase for the repository name.
2. Open **Settings → Pages → Build and deployment**, and select **GitHub Actions** as the source. If the option is unavailable until the first push, enable it immediately after step 3.
3. From this project folder, run the following. Replace the remote with your repository URL if you used a different username.

   ```sh
   git init -b main
   git add .
   git status --short --ignored
   git diff --cached --name-only
   git commit -m "Launch editorial portfolio"
   git remote add origin https://github.com/TJalagam/tjalagam.github.io.git
   git push -u origin main
   ```

4. In **Actions**, open **Deploy to GitHub Pages** and check that both jobs pass. If the first push ran before Pages was configured, use **Run workflow** on the `main` branch after enabling it.
5. Open the deployment URL from the finished workflow or **Settings → Pages** in a private browser window while signed out. Verify Home, Writing, About, the sitemap at `/sitemap.xml`, and any featured reading links. Check on a phone before sharing the URL.

The workflow reads the site's origin and base path from GitHub Pages. It also supports a project repository such as `writing`, whose address includes `/writing/`. To simulate a different origin or project path locally, build with `SITE_URL=https://YOUR-USERNAME.github.io SITE_BASE=/YOUR-REPOSITORY npm run build`.

## Connect a custom domain later

Verify the domain with GitHub, set the desired domain under **Settings → Pages → Custom domain**, and configure DNS using the records in GitHub's instructions. Enable **Enforce HTTPS** once it becomes available. Run the workflow again to update canonical and sitemap URLs, then check both in a private window. For local production builds, set `SITE_URL=https://tarinijalagam.com` once that domain is yours.

- [GitHub Pages custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)
- [Astro’s Markdown content collections guide](https://docs.astro.build/en/guides/content-collections/)

## Maintenance

Edit the introduction in `src/pages/index.astro`, the biography in `src/pages/about.astro`, and shared styles in `src/styles/site.css`. The masthead uses an AI-generated editorial image of anonymous civic architecture at `src/assets/civic-architecture.jpg`. It was made with the built-in image generator using this prompt: “Wide black-and-white 35mm editorial photograph for a political writing portfolio. A tightly cropped anonymous neoclassical civic building, shot diagonally at street level. Fluted limestone columns and monumental stone stairs, strong daylight and a diagonal shadow, fine film grain. Quiet, almost abstract composition with rich shadows. Landscape 3:2. No people, text, signage, graphics, or frame.” The site requires no hosted runtime, third-party scripts, or accounts for visitors.
