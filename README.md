# Business Analyst Portfolio

A static Next.js portfolio for Nguyễn Thị Yến Nhi, an aspiring Business Analyst. The homepage and work details use the shared content in `data/portfolio.ts`.

## Local checks

```sh
npm ci
npm run lint
npx next typegen
npx tsc --noEmit
npm run build
npm run start
```

## Vercel

Vercel can detect this Next.js project and use the default project root. The production build command is `npm run build`, with the default Next.js output directory. The current source code does not require environment variables.

## Add a project

Place an optional image in `public/images/` and any public documents in `public/docs/`. Add a work entry to the `projects` array in `data/portfolio.ts`. The cards, numbering and detail routes are generated from the array. Coursework entries go in `cases` using the same shape. Galleries use unique images from `image` and `artifacts`, up to three images.

```ts
{
  slug: "example-analysis",
  title: "Example analysis",
  role: "Business Analyst",
  year: "2026",
  context: "Academic project",
  challenge: "Describe the documented problem.",
  solution: "Describe your own analysis and deliverables.",
  result: "Describe the documented outcome.",
  image: { src: "/images/example.webp", alt: "Description of the diagram" },
  documents: [{ title: "Analysis", url: "/docs/example.pdf" }],
  sections: [{ title: "Scope", text: "Explain the scope and decisions." }],
  reflection: "Describe a lesson or a possible refinement.",
}
```

Remove `image` or use an empty `documents` array when no public material is available. Use `links: [{ title: "Repository", url: "https://..." }]` for a project link. Check documents and screenshots for private information before adding them.

## Add cases to a course

Course settings live in `courses` in `data/portfolio.ts`. Set `courseSlug` on each case and choose the course's `featuredSlug`. The homepage shows the featured case, while the course page lists all cases. Add `tools` and `year` to each case for the course list.

The course currently lists the supplied D1 and D2 case studies. Add another case to `cases` only when its source material is available, then set its `courseSlug` and update the course's `featuredSlug` if appropriate.

## Content sources

- Profile, education, skills, certificate and project contributions come from the supplied CV. The site uses “Aspiring Business Analyst” for the profile role.
- HR analysis and its original function and activity diagrams come from the supplied HR SRS. The full SRS PDF is available locally and from its Google Drive link.
- The clinic (D1) and hotel (D2) case studies link to the supplied practical exam PDFs both locally and on Google Drive.
- The Education section links to the IELTS certificate on Google Drive. The CV stays private.
- The FreshLens screenshots show the upload and camera workflows, including quality warnings and unsupported inputs. The project page links to the [FreshLens repository](https://github.com/vandat-snk/FreshLens/tree/Nhi).

The structure of the case studies follows the supplied portfolio template. The use of requirements, models and traceability as an organizing principle is informed by the [IIBA Business Analysis Standard](https://www.iiba.org/knowledgehub/the-business-analysis-standard/4-implementing-business-analysis/4-4-understanding-requirements-and-designs/).
