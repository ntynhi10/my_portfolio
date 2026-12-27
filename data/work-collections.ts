import { cases, courses, type Work } from "@/data/portfolio";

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

export function workImages(work: Work) {
  const images = [
    ...(work.image ? [work.image] : []),
    ...(work.artifacts ?? []).map(({ src, alt }) => ({ src, alt })),
  ];
  return images.filter((image, index) => images.findIndex((item) => item.src === image.src) === index).slice(0, 3);
}
