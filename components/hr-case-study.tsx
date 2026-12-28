import Image from "next/image";
import Link from "next/link";
import { LinkArrow } from "@/components/link-arrow";
import { DocumentLinks } from "@/components/document-links";
import type { Work } from "@/data/portfolio";

const sections = [
  ["overview", "Project overview"],
  ["problem", "Business needs"],
  ["contribution", "My contribution"],
  ["approach", "Analysis approach"],
  ["approval", "Recruitment example"],
  ["artifacts", "Selected artifacts"],
  ["outcome", "Outcome & reflection"],
  ["document", "Full document"],
] as const;

const figures = [
  {
    title: "HR function diagram",
    image: "/images/hr-function-structure.webp",
    fullImage: "/images/hr-function-structure.png",
    width: 2560,
    height: 1889,
    alt: "HR functions grouped under master data, recruitment, training and employee records",
    caption: "The diagram groups HR tasks into four areas. For example, the recruitment branch breaks down into staffing plans, hiring requests, campaigns and the talent pool.",
  },
  {
    title: "Staffing plan mockup",
    image: "/images/hr-staffing-screen-detail.webp",
    fullImage: "/images/hr-staffing-screen.png",
    width: 1600,
    height: 1100,
    alt: "Staffing-plan list with headcount, status and available actions",
    caption: "In row DB001, one of five backend developers is leaving. Four will remain, so the team needs two hires to reach its target of six.",
  },
  {
    title: "Approval activity diagram",
    image: "/images/hr-approval-activity-detail.webp",
    fullImage: "/images/hr-approval-activity.png",
    width: 1700,
    height: 1722,
    alt: "Activity diagram showing how the board of directors approves or rejects a staffing plan",
    caption: "The left lane shows the board’s decisions. The right lane shows how the system saves a decision or prompts the reviewer to enter a missing reason.",
  },
];

function SectionHeading({ index }: { index: number }) {
  const [id, title] = sections[index];
  return <h2 id={id}>{title}</h2>;
}

export function HrCaseStudy({ work }: { work: Work }) {
  return <main className="hr-case">
    <div className="hr-case-shell">
      <Link className="hr-back" href="/#projects"><LinkArrow direction="left" /> Back to portfolio</Link>
      <header className="hr-hero">
        <p className="hr-eyebrow">Academic project <span aria-hidden="true">/</span> Human resources</p>
        <h1>{work.title}<span className="hr-title-dot">.</span></h1>
        <div className="hr-meta">
          <div><span>Role</span><strong>Business Analyst</strong></div>
          <div><span>Period</span><strong>Apr–Oct 2026</strong></div>
          <div><span>Deliverable</span><strong>Software Requirements Specification</strong></div>
        </div>
      </header>

      <div className="hr-reading-layout">
        <aside>
          <nav className="hr-contents" aria-label="On this page">
            <p>On this page</p>
            <ol>{sections.map(([id, title]) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
          </nav>
        </aside>
        <article className="hr-reading">
          <section aria-labelledby="overview">
            <SectionHeading index={0} />
            <p>Based on the provided Business Requirements Document (BRD), I prepared a Software Requirements Specification (SRS) for an HR management system.</p>
            <p>I mapped four HR modules. The 36 use case specifications cover master data, recruitment and training. For employee records and changes, I outlined the scope in the functional decomposition diagram and drafted questions for HR staff.</p>
          </section>

          <section aria-labelledby="problem">
            <SectionHeading index={1} />
            <p>These examples reflect the responsibilities of four HR roles described in the SRS.</p>
            <ul className="hr-approach-list">
              <li><strong>HR managers</strong> need to maintain the organization chart and see which positions belong to each department.</li>
              <li><strong>Recruiters</strong> need to plan hiring, submit requests for approval, manage campaigns and track candidate sources.</li>
              <li><strong>Training specialists</strong> need to schedule sessions and track attendance and results for each participant.</li>
              <li><strong>HR administrative staff</strong> need to keep employee records, contracts and work histories current as employees change roles or departments.</li>
            </ul>
          </section>

          <section aria-labelledby="contribution">
            <SectionHeading index={2} />
            <p>I prepared the stakeholder register and drafted a questionnaire for the board of directors, the HR manager and HR staff. I also mapped the business processes and organized the system’s functions into a diagram.</p>
            <p>I wrote use case specifications covering business rules, alternative flows, exceptions and field validation. I drew UML activity diagrams and designed static mockups in Figma.</p>
          </section>

          <section aria-labelledby="approach">
            <SectionHeading index={3} />
            <ol className="hr-approach-list">
              <li><strong>Identify responsibilities.</strong> I mapped who initiates each process, who reviews the request and who acts on the decision.</li>
              <li><strong>Flag open questions.</strong> I drafted questions for each role, such as how HR staff collect applications from different sources and where they store training results.</li>
              <li><strong>Trace the workflow.</strong> I looked for decisions that affect later steps. For example, a training specialist can schedule a session only after the HR manager approves the plan.</li>
              <li><strong>Specify the behavior.</strong> I translated that rule into a requirement for the scheduling form. The specialist must select a plan, and the list must show only approved plans.</li>
            </ol>
          </section>

          <section aria-labelledby="approval">
            <SectionHeading index={4} />
            <p>My SRS distinguishes two approvals for hiring within a staffing plan. The board of directors reviews the plan. Once it is approved, the recruiter can use it to create a hiring request for the HR manager to review.</p>
            <div className="hr-decision-list">
              <div>
                <h3>Business rule</h3>
                <p>Expected departures reduce the number of people who will remain in a position. If that number already meets or exceeds the target, the hiring need is zero.</p>
                <p className="hr-formula">To recruit = max(0, target − current + upcoming departures)</p>
              </div>
              <div>
                <h3>Access control</h3>
                <p>To approve or reject a staffing plan, a board member must be signed in and have approval rights. The plan must be pending approval.</p>
              </div>
              <div>
                <h3>Input validation</h3>
                <p>Rejecting a plan requires a reason of up to 1,000 characters. If the field is blank, the system blocks the rejection, displays a message and moves the cursor to the empty field.</p>
              </div>
            </div>
          </section>

          <section className="hr-artifacts" aria-labelledby="artifacts">
            <SectionHeading index={5} />
            {figures.map((figure) => <figure key={figure.title}>
              <a className="hr-figure-image" href={figure.fullImage} target="_blank" rel="noreferrer" aria-label={`Open full-size image of ${figure.title}`}>
                <Image src={figure.image} alt={figure.alt} width={figure.width} height={figure.height} unoptimized loading="lazy" />
              </a>
              <figcaption><strong>{figure.title}</strong><span>{figure.caption}</span></figcaption>
            </figure>)}
          </section>

          <section aria-labelledby="outcome">
            <SectionHeading index={6} />
            <div className="hr-flow-block">
              <h3>36 use case specifications in the SRS</h3>
              <ul className="hr-flow">
                {work.sections.map(({ title, text }) => (
                  <li key={title}><strong>{title}</strong><small>{text}</small></li>
                ))}
              </ul>
            </div>
            <p>{work.reflection}</p>
          </section>

          <section className="hr-document" aria-labelledby="document">
            <SectionHeading index={7} />
            <DocumentLinks documents={work.documents} links={work.links} />
          </section>
        </article>
      </div>
    </div>
  </main>;
}
