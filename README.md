# Nikhil Khade · Engineering portfolio

A static-first Next.js App Router portfolio for AI, data engineering and analytics work. The home page presents three projects, grouped skills, contact details and optional resume actions. Each project has a pre-rendered page with its problem, solution, features, stack, technical decisions and implementation.

## Stack and structure

Use Node.js 24 and npm 11 to match the tested environment. The lockfile pins dependencies. Next.js 16 and React 19 render the site with strict TypeScript. Tailwind CSS 4 provides layout utilities, and CSS variables control the palette. Manrope and IBM Plex Mono are served locally. Lucide supplies icons. Motion animates the current navigation marker. The header handles browser state, while the project and skill lists are server components.

- `app/` contains layout, home, metadata routes, global styles, error states and `projects/[slug]/page.tsx`.
- `components/` contains navigation, contact links, resume actions and project cards.
- `data/profile.ts` stores identity, contact URLs, resume path, description and canonical origin.
- `data/projects.ts` contains typed project records. `data/skills.ts` groups skills with icons.
- `public/` contains the logo and original particle artwork.
- `tests/site.spec.ts` covers navigation, themes, project routes, URLs and PDF delivery.

## Local development

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. Edit content in the data files and check the result in both themes. The initial theme is dark. A small script reads the saved preference before paint. Storage restrictions only affect persistence.

## Release checks

Stop the dev server before building. In a clean checkout run the following commands.

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm test
npm run start
```

The production build uses Webpack. Tests start their own production server on port 3142 and use Chromium widths of 390, 820 and 1440 pixels. Set CHROMIUM_PATH to use an existing compatible executable. The tests check link targets locally. Check third-party availability separately. The final command serves the built site on port 3000. Rebuild after changes to data, public assets or deployment variables.

## Updating content

### Projects

Copy an object in `data/projects.ts`. Supply a unique lowercase hyphenated slug, title, category, Lucide icon, summary, problem, solution, features, stack, decisions and implementation. Add the actual HTTPS repository URL in github. Omit github if the repository is private and no public link is appropriate. Keep existing slugs stable for incoming links. Array order determines card order. The home page, detail pages and sitemap all use this array.

Update the record directly to revise a project. Keep proposals in solution and limit implementation to work you can substantiate. The current description of completed work is based on the supplied resume. Review the public repository before adding performance claims or deployment details.

### Skills, social profiles and resume

Edit or append an icon, category name and list of skills in `data/skills.ts`. Import new icons from lucide-react. Edit linkedin and github in `data/profile.ts` using absolute profile URLs.

The public source omits the resume PDF and contact email. Their controls stay hidden until configured. To enable them locally, place your approved PDF in public/ and add these lines to .env.local using your own values.

```dotenv
NEXT_PUBLIC_CONTACT_EMAIL=you@example.com
NEXT_PUBLIC_RESUME_PATH=/nikhil_resume.pdf
```

Both variables are public at build time. Only use information intended for visitors. PDF files in public/ are ignored by Git. For deployment, supply the PDF as a same-origin static asset during the build and configure the variables in the hosting environment. Rebuild after changes. For browser tests with resume actions enabled, export both variables in the test shell too.

### Screenshots and videos in a future release

The optional media, demo and metrics fields reserve content types for a future renderer. They currently produce no UI. Once assets are approved, place optimized files under `public/projects/<slug>/` and add entries such as the following to the project record.

```ts
media: [
  { kind: "image", src: "/projects/example/dashboard.webp", description: "Dashboard showing energy trends by month" },
  { kind: "video", src: "/projects/example/walkthrough.mp4", description: "Pipeline walkthrough" }
]
```

Add a shared media component to the detail template once. Render only nonempty media arrays. Use next/image with dimensions and meaningful alt text, or native video controls with captions and a transcript. For YouTube, validate the video ID and load the privacy-enhanced player on demand. Include a text equivalent for diagrams. Check mobile sizing and loading cost before release.

## GitHub and Vercel

1. Review the public PDF, profile links and tracked files. Create an empty GitHub repository in your account. If starting from the ZIP, extract it, run `git init -b main`, `git add .` and `git commit -m "Initial portfolio"`. The local project already has Git initialized.
2. Substitute the actual GitHub remote URL below and push from the project folder.

```sh
git remote add origin YOUR_GITHUB_REMOTE_URL
git push -u origin main
```

3. In Vercel choose Add New Project, import the repository and select the Next.js preset. Use the folder containing package.json as the root, Node 24, npm ci and npm run build. Keep the default output settings.
4. Set SITE_URL to the full public HTTPS origin when known. Without it, the app uses VERCEL_PROJECT_PRODUCTION_URL on Vercel and localhost during local builds. Redeploy after changing the origin. No API keys are required.
5. Inspect the preview, both themes, mobile menu, all project links and both PDF actions. Confirm /robots.txt and /sitemap.xml use the production origin. Publish from main when ready. For a custom domain, configure DNS through Vercel, update SITE_URL and redeploy.
