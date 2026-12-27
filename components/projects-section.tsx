"use client";

import Image from "next/image";
import Link from "next/link";
import { LinkArrow } from "@/components/link-arrow";
import { useState } from "react";
import { cases, courses, projects, type Work } from "@/data/portfolio";
import { courseEntries, workImages, type Course } from "@/data/work-collections";
import { MotionDot } from "@/components/viewport-motion";

type Filter = "all" | "projects" | "cases";
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" }, { id: "projects", label: "Projects" }, { id: "cases", label: "Case studies" },
];

function Gallery({ work }: { work: Work }) {
  const images = workImages(work);
  if (!images.length) return <div className="gallery-empty">Image to be added</div>;
  return <div className="work-gallery" data-count={images.length}>
    {images.map((image) => <div className="gallery-frame" key={image.src}>
      <Image src={image.src} alt={image.alt} fill unoptimized sizes="(max-width: 767px) 70vw, 38vw" />
    </div>)}
  </div>;
}

function WorkCard({ work, index, kind, course }: { work: Work; index: number; kind: "Project" | "Case study"; course?: Course }) {
  const more = course ? courseEntries(course).filter((entry) => entry.slug !== work.slug).length : 0;
  return <article className={"proj rv" + (index % 2 ? " reversed" : "")}>
    <div className="project-copy">
      <div className="project-meta">
        <span className="number">{String(index + 1).padStart(2, "0")}</span>
        <span className="kind-badge">{kind}</span>
        <span className="badge">{work.role} · {work.year}</span>
      </div>
      <h3>{work.title}</h3>
      <p><strong>Challenge:</strong> {work.challenge}</p>
      <p><strong>Solution:</strong> {work.solution}</p>
      <p className="result"><strong>Result:</strong> {work.result}</p>
      <Link className="btn go" href={`/projects/${work.slug}`}>Read more <LinkArrow /></Link>
      {course && more > 0 && <Link className="course-more" href={`/projects/${course.slug}`}>
        +{more} more {more === 1 ? "case study" : "case studies"} from {course.title} <LinkArrow />
      </Link>}
    </div>
    <div className="project-visual"><Gallery work={work} /></div>
  </article>;
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const counts = {
    projects: projects.length,
    cases: cases.length + courses.reduce((total, course) => total + course.pendingCases.length, 0),
  };
  const entries = [
    ...projects.map((work) => ({ work, kind: "Project" as const, course: undefined as Course | undefined })),
    ...cases.filter((work) => !work.courseSlug || courses.find((course) => course.slug === work.courseSlug)?.featuredSlug === work.slug)
      .map((work) => ({ work, kind: "Case study" as const, course: courses.find((course) => course.slug === work.courseSlug) })),
  ];
  const visible = entries.map((entry, index) => ({ ...entry, index })).filter(({ kind }) =>
    filter === "all" || (filter === "projects" ? kind === "Project" : kind === "Case study"));
  const totals = { all: counts.projects + counts.cases, ...counts };

  return <section id="projects" className="projects section">
    <div className="wrap projects-inner">
      <div>
        <h2 className="section-heading wipe"><span className="hl">Projects &amp; case studies</span><MotionDot /></h2>
        <fieldset className="project-filters" aria-label="Filter projects and case studies" role="radiogroup">
          {filters.map(({ id, label }) => <label className="filter-option" key={id}>
            <input type="radio" name="work-filter" value={id} checked={filter === id} onChange={() => setFilter(id)} />
            <span className="filter-label"><span className="filter-initial">{label[0]}</span>{label.slice(1)} <span className="filter-count">{totals[id]}</span></span>
          </label>)}
        </fieldset>
      </div>
      {visible.map(({ work, index, kind, course }) => <WorkCard key={work.slug} {...{ work, index, kind, course }} />)}
    </div>
  </section>;
}
