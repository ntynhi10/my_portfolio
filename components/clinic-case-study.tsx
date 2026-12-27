import Image from "next/image";
import Link from "next/link";
import { LinkArrow } from "@/components/link-arrow";
import { DocumentLinks } from "@/components/document-links";
import type { Work } from "@/data/portfolio";

const sections = [
  ["overview", "Project overview"],
  ["actors", "Scope & actors"],
  ["booking", "Appointment use case"],
  ["data", "Data model"],
  ["sequence", "Appointment sequence"],
  ["architecture", "Architecture & requirements"],
  ["artifacts", "Selected artifacts"],
  ["outcome", "Outcome & reflection"],
] as const;

const figures = {
  useCases: {
    title: "System use case diagram",
    src: "/images/clinic-d1-use-cases.webp",
    width: 1684, height: 1158,
    alt: "An Tâm clinic actors and use cases",
    caption: "The clinic system boundary, its actors and the included appointment-selection steps.",
  },
  data: {
    title: "Entity and relationship model",
    src: "/images/clinic-d1-data-model.webp",
    width: 1684, height: 1206,
    alt: "Clinic entities, attributes and relationships",
    caption: "The ten entities and relationships used to define the relational schema.",
  },
  sequence: {
    title: "Appointment sequence diagram",
    src: "/images/clinic-d1-booking-sequence.webp",
    width: 1684, height: 1162,
    alt: "Appointment sequence showing the available and already-booked slot paths",
    caption: "Messages between the patient, booking form, controller and entities, including the unavailable-slot path.",
  },
  architecture: {
    title: "Proposed service architecture",
    src: "/images/clinic-d1-architecture.webp",
    width: 1684, height: 790,
    alt: "Proposed clinic web, gateway, services, database, cache and external systems",
    caption: "The proposed services and their connections to storage, the payment gateway and email.",
  },
};

function Figure({ figure }: { figure: (typeof figures)[keyof typeof figures] }) {
  return <figure>
    <a className="hr-figure-image" href={figure.src} target="_blank" rel="noreferrer" aria-label={"Open full-size image of " + figure.title}>
      <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} unoptimized loading="lazy" />
    </a>
    <figcaption><strong>{figure.title}</strong><span>{figure.caption}</span></figcaption>
  </figure>;
}

export function ClinicCaseStudy({ work }: { work: Work }) {
  return <main className="hr-case">
    <div className="hr-case-shell">
      <Link className="hr-back" href="/projects/system-analysis-and-design"><LinkArrow direction="left" /> Back to course</Link>
      <header className="hr-hero">
        <p className="hr-eyebrow">Case study <span aria-hidden="true">/</span> Systems analysis</p>
        <h1>{work.title}<span className="hr-title-dot">.</span></h1>
        <div className="hr-meta">
          <div><span>Course</span><strong>System Analysis &amp; Design</strong></div>
          <div><span>Exercise</span><strong>Practical exam · D1</strong></div>
          <div><span>Year</span><strong>{work.year}</strong></div>
        </div>
      </header>
      <div className="hr-reading-layout">
        <aside>
          <nav className="hr-contents" aria-label="On this page">
            <p>On this page</p>
            <ol>{sections.map(([id, title]) => <li key={id}><a href={"#" + id}>{title}</a></li>)}</ol>
          </nav>
        </aside>
        <article className="hr-reading">
          <section aria-labelledby="overview">
            <h2 id="overview">Project overview</h2>
            <p>This practical exercise analyzes the An Tâm general clinic system. It covers online appointments, reception, examinations, prescriptions, invoicing and electronic payment.</p>
            <p>I connected the system scope and actor responsibilities to an appointment specification, a data model, a message sequence and a proposed service architecture. I modeled a second availability check before recording the appointment to handle a slot taken while the patient enters their details.</p>
          </section>
          <section aria-labelledby="actors">
            <h2 id="actors">Scope &amp; actors</h2>
            <ul className="hr-approach-list">
              <li><strong>Patient.</strong> Books an appointment online and pays the invoice.</li>
              <li><strong>Receptionist.</strong> Looks up appointments and creates examination records, including for walk-in patients.</li>
              <li><strong>Doctor.</strong> Examines patients, records diagnoses and writes prescriptions.</li>
              <li><strong>Cashier.</strong> Creates an invoice for the examination fee and medication costs.</li>
              <li><strong>Administrator.</strong> Maintains specialties, doctors, work schedules and medicines.</li>
              <li><strong>Payment gateway.</strong> Processes electronic invoice payments.</li>
            </ul>
            <p>The use case model includes specialty, doctor and available-slot selection in appointment booking. Creating a record for a walk-in patient extends the examination-record use case.</p>
          </section>
          <section aria-labelledby="booking">
            <h2 id="booking">Appointment use case</h2>
            <p><strong>Precondition.</strong> The specialty, doctor and appointment slot are valid.</p>
            <ol className="hr-approach-list">
              <li>The patient selects a specialty, a doctor in that specialty and a date.</li>
              <li>The system shows the doctor’s available slots for that date.</li>
              <li>The patient selects a slot and enters personal information.</li>
              <li>The system checks the slot again, records the appointment and sends a confirmation email.</li>
            </ol>
            <div className="hr-decision-list">
              <div><h3>No available slots</h3><p>The system reports that no slots remain for the selected date and offers a different date or doctor.</p></div>
              <div><h3>Slot taken meanwhile</h3><p>The system reports that the selected slot has just been booked and returns the patient to the available-slot step.</p></div>
            </div>
          </section>
          <section aria-labelledby="data">
            <h2 id="data">Data model</h2>
            <p>The model contains ten entities: Patient, Specialty, Doctor, Examination Record, Medicine Type, Prescription Detail, Invoice, Appointment, Daily Working Slot and Prescription.</p>
            <p>A specialty has many doctors. Doctors have working slots, appointments and examination records. Patients can have many appointments and examination records. An examination record may have one invoice and one prescription.</p>
            <p>The relational schema places foreign keys on the corresponding records. Prescription Detail uses the prescription and medicine identifiers together as its key and stores quantity and usage instructions.</p>
          </section>
          <section aria-labelledby="sequence">
            <h2 id="sequence">Appointment sequence</h2>
            <p>The patient uses <code>FormDatLich</code> to select a specialty, doctor and date. <code>DatLichCtrl</code> requests available slots from <code>KhungGioLamTheoNgay</code> and returns them to the form.</p>
            <p>After the patient selects a slot, the controller checks it again. If it is free, the controller creates <code>LichHen</code> and confirms the appointment. If it has been taken, the form receives an unavailable-slot message.</p>
          </section>
          <section className="hr-artifacts" aria-labelledby="architecture">
            <h2 id="architecture">Architecture &amp; requirements</h2>
            <p>The proposed design uses React for the web form and Kong as the API gateway. Node.js with Express handles slot lookup and notifications. Spring Boot handles appointments and payments. PostgreSQL stores data, Redis caches available slots and RabbitMQ carries events.</p>
            <ul className="hr-approach-list">
              <li><strong>Capacity.</strong> Support approximately 1,500 concurrent users on Monday mornings.</li>
              <li><strong>Payment.</strong> Use the bank payment gateway without storing card information.</li>
              <li><strong>Notifications.</strong> Send confirmation email within one minute. Email failure must leave the appointment intact.</li>
              <li><strong>Access.</strong> Limit diagnosis and prescription access to the treating doctor and log record access.</li>
              <li><strong>Response time.</strong> Return available-slot search results in under two seconds.</li>
            </ul>
            <p>The proposed endpoints are <code>GET /api/khung-gio-trong</code> for slot lookup, <code>POST /api/dat-lich</code> for booking and <code>POST /api/thanh-toan</code> for payment status.</p>
            <Figure figure={figures.architecture} />
          </section>
          <section className="hr-artifacts" aria-labelledby="artifacts">
            <h2 id="artifacts">Selected artifacts</h2>
            <p>These diagrams connect the clinic’s actors, stored data and appointment interactions. Open any image for a full-size view.</p>
            {[figures.useCases, figures.data, figures.sequence].map((figure) => <Figure key={figure.src} figure={figure} />)}
          </section>
          <section aria-labelledby="outcome">
            <h2 id="outcome">Outcome &amp; reflection</h2>
            <p>The exercise produced use case, entity and sequence models, a relational schema and a proposed service architecture with API endpoints.</p>
            <p>The appointment flow shows why availability is checked again after the patient enters their details. The design also separates email delivery from a successful booking. Capacity and response times are requirements in the exercise.</p>
            <DocumentLinks documents={work.documents} />
          </section>
        </article>
      </div>
    </div>
  </main>;
}
