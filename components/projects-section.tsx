"use client";

import { PreviewImage } from "@/components/preview-image";
import Link from "next/link";
import { LinkArrow } from "@/components/link-arrow";
import { useState } from "react";
import type { HomeProjects } from "@/data/work-collections";
import { MotionDot } from "@/components/viewport-motion";

type Filter = "all" | "projects" | "cases";
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" }, { id: "projects", label: "Projects" }, { id: "cases", label: "Case studies" },
];

type Card = HomeProjects["entries"][number];

function Gallery({ images, eager }: { images: Card["work"]["images"]; eager: boolean }) {
  if (!images.length) return <div className="gallery-empty">Image to be added</div>;
  return <div className="work-gallery" data-count={images.length}>
    {images.map((image) => <div className="gallery-frame" key={image.src}>
      <PreviewImage {...image} fill unoptimized loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "low" : "auto"} style={{ objectFit: "contain" }}
        sizes="(max-width: 767px) 70vw, 38vw" />
    </div>)}
  </div>;
}

function WorkCard({ work, index, kind, course }: Card) {
  const more = course?.more ?? 0;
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
    <div className="project-visual"><Gallery images={work.images} eager={index === 0} /></div>
  </article>;
}

export function ProjectsSection({ totals, entries }: HomeProjects) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = entries.filter(({ kind }) =>
    filter === "all" || (filter === "projects" ? kind === "Project" : kind === "Case study"));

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
