import { previews } from "@/assets/previews";
import { cases, courses, projects, type Work } from "@/data/portfolio";

export type CourseEntry = {
  slug: string;
  title: string;
  tools: string[];
  year: string;
  pending: boolean;
};

export type Course = (typeof courses)[number];

export function courseEntries(course: Course): CourseEntry[] {
  return [
    ...cases.filter((work) => work.courseSlug === course.slug)
      .sort((a, b) => Number(b.slug === course.featuredSlug) - Number(a.slug === course.featuredSlug))
      .map((work) => ({
      slug: work.slug, title: work.title, tools: work.tools ?? [], year: work.year, pending: false,
    })),
    ...course.pendingCases.map((entry) => ({ ...entry, pending: true })),
  ];
}

function workImages(work: Work) {
  const images = [
    ...(work.image ? [work.image] : []),
    ...(work.artifacts ?? []).map(({ src, alt }) => ({ src, alt })),
  ];
  return images
    .filter((image, index) => images.findIndex((item) => item.src === image.src) === index)
    .slice(0, 3)
    .map(({ src, alt }) => {
      const preview = previews[src];
      return preview ? { ...preview, fallbackSrc: src, alt } : { src, alt };
    });
}

// Keep the full reports, captions and course material out of the filter's client bundle.
function homeCard(work: Work, kind: "Project" | "Case study", course?: Course) {
  const { slug, title, role, year, challenge, solution, result } = work;
  return {
    kind,
    work: { slug, title, role, year, challenge, solution, result, images: workImages(work) },
    course: course && {
      slug: course.slug,
      title: course.title,
      more: courseEntries(course).filter((entry) => entry.slug !== slug).length,
    },
  };
}

export function homeProjects() {
  const caseCount = cases.length + courses.reduce((total, course) => total + course.pendingCases.length, 0);
  const entries = projects.map((work) => homeCard(work, "Project"));
  for (const work of cases) {
    const course = courses.find((item) => item.slug === work.courseSlug);
    if (!work.courseSlug || course?.featuredSlug === work.slug) {
      entries.push(homeCard(work, "Case study", course));
    }
  }
  return {
    totals: { all: projects.length + caseCount, projects: projects.length, cases: caseCount },
    entries: entries.map((entry, index) => ({ ...entry, index })),
  };
}

export type HomeProjects = ReturnType<typeof homeProjects>;
