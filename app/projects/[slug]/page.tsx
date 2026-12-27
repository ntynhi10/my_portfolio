import type { Metadata } from "next";
import Link from "next/link";
import { LinkArrow } from "@/components/link-arrow";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Footer, Nav } from "@/components/portfolio";
import { MotionDot } from "@/components/viewport-motion";
import { HrCaseStudy } from "@/components/hr-case-study";
import { FreshLensCaseStudy } from "@/components/freshlens-case-study";
import { HotelCaseStudy } from "@/components/hotel-case-study";
import { ClinicCaseStudy } from "@/components/clinic-case-study";
import { cases, courses, projects } from "@/data/portfolio";
import { courseEntries } from "@/data/work-collections";

const allWork = [...projects, ...cases];
type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...allWork.map(({ slug }) => ({ slug })),
    ...courses.map(({ slug }) => ({ slug })),
    ...courses.flatMap((course) => course.pendingCases.map(({ slug }) => ({ slug }))),
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = allWork.find((item) => item.slug === slug);
  const course = courses.find((item) => item.slug === slug);
  const pending = courses.flatMap((item) => item.pendingCases).find((item) => item.slug === slug);
  return work ? { title: work.title, description: work.challenge } : { title: course?.title ?? pending?.title ?? "Portfolio" };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  const pendingCourse = courses.find((item) => item.pendingCases.some((entry) => entry.slug === slug));
  const pending = pendingCourse?.pendingCases.find((entry) => entry.slug === slug);
  if (course || pending) {
    return <div className="site">
      <Nav detail />
      <main className="detail course-detail">
        <div className="detail-inner wrap">
          <Link className="btn go back" href={pendingCourse ? `/projects/${pendingCourse.slug}` : "/#projects"}>
            <LinkArrow direction="left" /> {pendingCourse ? "Back to course" : "Back to portfolio"}
          </Link>
          <p className="detail-context">{pending ? pendingCourse?.title : "Coursework"}</p>
          <h1>{course?.title ?? pending?.title}<MotionDot /></h1>
          {course ? <>
            <section className="course-process">
              <h2>Shared analysis process</h2>
              <ol>{course.process.map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
            <section>
              <h2>Case studies</h2>
              <div className="course-list">{courseEntries(course).map((entry) => <Link className="course-entry" href={`/projects/${entry.slug}`} key={entry.slug}>
                <strong>{entry.title}</strong>
                <span>{entry.tools.join(" · ") || "Tools to be added"}</span>
                <span>{entry.year || "Year to be added"}</span>
                <LinkArrow />
              </Link>)}</div>
            </section>
          </> : <p>Case details and supporting materials will be added when available.</p>}
        </div>
      </main>
      <Footer />
    </div>;
  }
  const work = allWork.find((item) => item.slug === slug);
  if (!work) notFound();
  if (work.slug === "human-resource-management") {
    return <div className="site"><Nav detail /><HrCaseStudy work={work} /><Footer /></div>;
  }
  if (work.slug === "freshlens") {
    return <div className="site"><Nav detail /><FreshLensCaseStudy work={work} /><Footer /></div>;
  }
  if (work.slug === "hotel-booking-analysis") {
    return <div className="site"><Nav detail /><HotelCaseStudy work={work} /><Footer /></div>;
  }
  if (work.slug === "an-tam-clinic-analysis") {
    return <div className="site"><Nav detail /><ClinicCaseStudy work={work} /><Footer /></div>;
  }
  return (
    <div className="site">
      <Nav detail />
      <main className="detail">
        <div className="detail-inner wrap">
          <Link className="btn go back" href="/#projects"><LinkArrow direction="left" /> Back to portfolio</Link>
          <p className="detail-context">{work.context}</p>
          <h1>{work.title}<MotionDot /></h1>
          <p className="detail-role">{work.role} · {work.year}</p>
          <div className="detail-summary">
            <div><h2>Challenge</h2><p>{work.challenge}</p></div>
            <div><h2>Approach</h2><p>{work.solution}</p></div>
            <div><h2>Result</h2><p>{work.result}</p></div>
          </div>
          <div className="detail-sections">
            {work.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
            {work.artifacts && <section className="artifacts">
              <h2>Selected artifacts</h2>
              {work.artifacts.map((artifact) => <figure key={artifact.src}>
                <Image src={artifact.src} alt={artifact.alt} width={artifact.width} height={artifact.height} unoptimized />
                <figcaption>{artifact.caption}</figcaption>
              </figure>)}
            </section>}
            <section><h2>Reflection</h2><p>{work.reflection}</p></section>
          </div>
          {work.documents.length > 0 && <section className="documents">
            <h2>Supporting material</h2>
            {work.documents.map((doc) => <a className="btn go" key={doc.url} href={doc.url} target="_blank" rel="noreferrer">View document · {doc.title} <LinkArrow /></a>)}
          </section>}
          {work.links && work.links.length > 0 && <section className="documents">
            <h2>Project links</h2>
            {work.links.map((link) => <a className="btn go" key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.title} <LinkArrow /></a>)}
          </section>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
