import Image from "next/image";
import Link from "next/link";
import { LinkArrow } from "@/components/link-arrow";
import { DocumentLinks } from "@/components/document-links";
import type { Work } from "@/data/portfolio";

const sections = [
  ["overview", "Project overview"],
  ["actors", "Scope & actors"],
  ["booking", "Booking use case"],
  ["data", "Data model"],
  ["sequence", "Booking sequence"],
  ["architecture", "Architecture & requirements"],
  ["artifacts", "Selected artifacts"],
  ["outcome", "Outcome & reflection"],
] as const;

const figures = {
  useCases: {
    title: "System use case diagram",
    src: "/images/hotel-d2-use-cases.webp",
    width: 1684, height: 1028,
    alt: "Bien Xanh hotel use cases and their customer, receptionist, manager and payment gateway actors",
    caption: "The system boundary, actors and relationships between booking, deposit and cancellation use cases.",
  },
  data: {
    title: "Class and data model",
    src: "/images/hotel-d2-data-model.webp",
    width: 1684, height: 1000,
    alt: "Hotel booking entities and their multiplicities",
    caption: "The entity relationships used to derive the relational schema and its primary and foreign keys.",
  },
  sequence: {
    title: "Booking sequence diagram",
    src: "/images/hotel-d2-booking-sequence.webp",
    width: 1684, height: 1162,
    alt: "Booking sequence with room availability, deposit and an unavailable-room alternative",
    caption: "Messages between the customer, form, controller and entities, including the alternative when a room is no longer available.",
  },
  architecture: {
    title: "Proposed service architecture",
    src: "/images/hotel-d2-architecture.webp",
    width: 1684, height: 768,
    alt: "Proposed hotel booking services, gateway, database, cache and notification queue",
    caption: "The proposed components and their connections to the payment gateway and email service.",
  },
};

function Figure({ figure }: { figure: (typeof figures)[keyof typeof figures] }) {
  return <figure>
    <a className="hr-figure-image" href={figure.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image of ${figure.title}`}>
      <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} unoptimized loading="lazy" />
    </a>
    <figcaption><strong>{figure.title}</strong><span>{figure.caption}</span></figcaption>
  </figure>;
}

export function HotelCaseStudy({ work }: { work: Work }) {
  return <main className="hr-case">
    <div className="hr-case-shell">
      <Link className="hr-back" href="/#projects"><LinkArrow direction="left" /> Back to portfolio</Link>
      <header className="hr-hero">
        <p className="hr-eyebrow">Case study <span aria-hidden="true">/</span> Systems analysis</p>
        <h1>{work.title}<span className="hr-title-dot">.</span></h1>
        <div className="hr-meta">
          <div><span>Course</span><strong>System Analysis &amp; Design</strong></div>
          <div><span>Exercise</span><strong>Practical exam · D2</strong></div>
          <div><span>Year</span><strong>{work.year}</strong></div>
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
            <h2 id="overview">Project overview</h2>
            <p>This coursework analyzes the Bien Xanh hotel system, from searching for available rooms and placing a booking to check-in, service usage, checkout and invoicing.</p>
            <p>I modeled the actors, booking flow, data relationships, message sequences and proposed service architecture. The booking specification rechecks room availability and defines a 30% deposit, including what happens when payment fails.</p>
          </section>

          <section aria-labelledby="actors">
            <h2 id="actors">Scope &amp; actors</h2>
            <ul className="hr-approach-list">
              <li><strong>Customer.</strong> Searches for rooms, books or cancels a room and pays the deposit.</li>
              <li><strong>Receptionist.</strong> Handles check-in, records service usage and completes checkout and invoicing.</li>
              <li><strong>Manager.</strong> Maintains room types, prices and service categories, and views monthly revenue reports.</li>
              <li><strong>Bank payment gateway.</strong> Processes deposit payments and refunds.</li>
            </ul>
            <p>The use case model includes room search and deposit within booking, and a deposit refund as an extension of cancellation.</p>
          </section>

          <section aria-labelledby="booking">
            <h2 id="booking">Booking use case</h2>
            <p><strong>Precondition.</strong> The customer provides valid check-in and check-out dates and a room type.</p>
            <ol className="hr-approach-list">
              <li>The customer searches by dates and room type. The system returns available rooms and prices.</li>
              <li>The customer selects one or more rooms and enters booking details.</li>
              <li>The system rechecks availability, stay dates and capacity, then calculates the total and a 30% deposit.</li>
              <li>After deposit payment, the system records the result, confirms the booking and sends a confirmation email.</li>
            </ol>
            <div className="hr-decision-list">
              <div><h3>No room available</h3><p>The system offers different dates or room types. If another customer has just booked the room, the flow returns to the search step.</p></div>
              <div><h3>Payment fails</h3><p>The system reports that the deposit was unsuccessful and allows another attempt. The room is not confirmed as held.</p></div>
            </div>
          </section>

          <section aria-labelledby="data">
            <h2 id="data">Data model</h2>
            <p>The model contains eight entities: Customer, Room Type, Room, Booking, Booking Detail, Service, Service Usage and Invoice.</p>
            <p>A room type can classify many rooms. A customer can have many bookings, and each booking contains one or more booking details. A booking can also have service usage records and up to one invoice.</p>
            <p>The relational schema carries these relationships into foreign keys, including the room type on Room and the booking and room references on Booking Detail.</p>
          </section>

          <section aria-labelledby="sequence">
            <h2 id="sequence">Booking sequence</h2>
            <p>The customer interacts with <code>FormDatPhong</code>, which calls <code>DatPhongCtrl</code> to search for available rooms. The controller returns the room list to the form.</p>
            <p>After selection, the controller creates the booking and its details if rooms remain available, then requests the deposit. The alternative path returns a room-unavailable message. Once the deposit is confirmed, the booking status is updated to <code>DA_COC</code> and confirmation is shown.</p>
          </section>

          <section className="hr-artifacts" aria-labelledby="architecture">
            <h2 id="architecture">Architecture &amp; requirements</h2>
            <p>The proposed design uses a React web interface, Kong API gateway, room-search and notification services in Node.js, and booking and payment services in Spring Boot. PostgreSQL stores booking data, Redis caches availability and RabbitMQ carries notification events.</p>
            <ul className="hr-approach-list">
              <li><strong>Capacity.</strong> Support approximately 2,000 concurrent customers during holidays.</li>
              <li><strong>Payment.</strong> Use the bank gateway for deposits and avoid storing card numbers.</li>
              <li><strong>Notifications.</strong> Send confirmation email within one minute. Email failure should not invalidate the booking.</li>
              <li><strong>Response time.</strong> Return room-search results in under two seconds.</li>
              <li><strong>Access.</strong> Require staff authentication for room and price updates and revenue reports.</li>
            </ul>
            <p>Example API endpoints in the design include <code>GET /api/phong-trong</code>, <code>POST /api/phieu-dat</code> and <code>POST /api/phieu-dat/&#123;maPhieu&#125;/coc</code>.</p>
            <Figure figure={figures.architecture} />
          </section>

          <section className="hr-artifacts" aria-labelledby="artifacts">
            <h2 id="artifacts">Selected artifacts</h2>
            <p>These models connect the system scope, stored data and booking interactions.</p>
            {[figures.useCases, figures.data, figures.sequence].map((figure) => <Figure key={figure.src} figure={figure} />)}
          </section>

          <section aria-labelledby="outcome">
            <h2 id="outcome">Outcome &amp; reflection</h2>
            <p>The exercise produced use case, data and sequence models, a relational schema, proposed service components and API endpoints.</p>
            <p>The booking flow makes two risks visible. Availability must be checked again before a booking is confirmed, and an email failure should leave the successful booking intact. The performance figures are design requirements for the exercise.</p>
            <DocumentLinks documents={work.documents} />
          </section>
        </article>
      </div>
    </div>
  </main>;
}
