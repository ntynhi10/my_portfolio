export type DocumentLink = { title: string; url: string; driveUrl?: string };
export type WorkSection = { title: string; text: string };
export type Artifact = { src: string; alt: string; caption: string; width: number; height: number };
export type Work = {
  slug: string;
  title: string;
  role: string;
  year: string;
  context: string;
  challenge: string;
  solution: string;
  result: string;
  image?: { src: string; alt: string };
  documents: DocumentLink[];
  links?: DocumentLink[];
  artifacts?: Artifact[];
  sections: WorkSection[];
  reflection: string;
  courseSlug?: string;
  tools?: string[];
};

export const courses = [
  {
    slug: "system-analysis-and-design",
    title: "System Analysis & Design",
    featuredSlug: "hotel-booking-analysis",
    process: [
      "Identify the scope, actors and business flows from the exercise brief.",
      "Model use cases and exceptions, then describe the data and message flows.",
      "Record design constraints and non-functional requirements alongside the models.",
    ],
    pendingCases: [] as { slug: string; title: string; tools: string[]; year: string }[],
  },
];

export const profile = {
  name: "Nguyễn Thị Yến Nhi",
  nameLines: ["Nguyễn Thị", "Yến Nhi"],
  shortName: "yen nhi",
  role: "Aspiring Business Analyst",
  student: "Information Systems Student",
  email: "n.t.y.nhi0510@gmail.com",
  phone: "0704898467",
  github: "https://github.com/ntynhi10",
  linkedin: "", // [TODO: Add the public LinkedIn URL when provided.]
  location: "Ho Chi Minh City, Vietnam",
  portrait: "/images/portrait-cutout.webp",
  rotating: ["I map processes", "I specify use cases", "I clarify business rules"],
  tagline: "Eager to learn, open to feedback, and attentive to detail.",
  about: [
    "I’m an Information Systems student at PTIT with a growing interest in business analysis.",
    "When analyzing a process, I pay attention to who is responsible, what rules guide each decision, and what happens when things don’t go as expected.",
    "Through academic projects, I’ve translated business needs into use case specifications, process diagrams, and interface mockups. I’m looking for an opportunity to apply these skills and grow alongside a software team.",
  ],
  languages: [
    { name: "Vietnamese", proficiency: "Native" },
    { name: "English", proficiency: "Technical reading and work-related communication" },
  ],
  skills: [
    {
      title: "Business analysis",
      groups: [
        { label: "Requirements analysis & documentation", items: ["Stakeholder identification", "Stakeholder registers", "Questionnaire design", "Business rules", "Functional & non-functional requirements", "SRS writing", "Use case specifications"] },
        { label: "Modeling & design", items: ["Process modeling", "Data modeling", "UML use case diagrams", "UML activity diagrams", "UML sequence diagrams", "Static mockups"] },
        { label: "Testing", items: ["UI testing", "User acceptance testing (UAT)"] },
      ],
    },
    {
      title: "Soft skills",
      groups: [
        { label: "", items: ["Communication", "Teamwork", "Presentation", "Self-directed learning"] },
      ],
    },
    {
      title: "Tools",
      groups: [
        { label: "Modeling & documentation", items: ["Figma", "Draw.io", "Word", "PowerPoint"] },
        { label: "Development & data", items: ["Python", "Streamlit", "Git/GitHub", "Docker", "Postman", "PostgreSQL", "Microsoft SQL Server"] },
        { label: "AI assistants", items: ["Claude", "Codex"] },
      ],
    },
  ],
  education: {
    degree: "Information Technology",
    specialization: "Information Systems",
    school: "Posts and Telecommunications Institute of Technology (PTIT), Ho Chi Minh City Campus",
    period: "2023 – Present",
  },
  certificates: [
    {
      title: "IELTS Academic, Overall Band 6.0 (B2)",
      driveUrl: "https://drive.google.com/file/d/1HeGlUaY0dC0PL8KpkrmS5JeqNrA4XV3z/view?usp=sharing",
    },
  ],
};

export const projects: Work[] = [
  {
    slug: "human-resource-management",
    title: "Human Resource Management System",
    role: "Business Analyst",
    year: "2026",
    context: "Software requirements specification · Apr–Oct 2026",
    challenge: "Translate the business needs in the provided BRD into system requirements for organizational data, recruitment, training and employee records.",
    solution: "Mapped HR workflows by role and specified who can take each action, when approval is required and how the system handles exceptions.",
    result: "Mapped four HR modules and documented 36 use cases across three of them, supported by activity diagrams and interface mockups.",
    image: { src: "/images/hr-staffing-screen-detail.webp", alt: "HR staffing plan list with approval statuses and available actions" },
    artifacts: [
      { src: "/images/hr-staffing-screen-detail.webp", alt: "HR staffing plan list with approval statuses and available actions", caption: "Staffing plan interface showing records, statuses and available actions.", width: 2978, height: 2048 },
      { src: "/images/hr-function-structure.webp", alt: "Functional decomposition of the HR management system", caption: "Functional decomposition of the HR management system and its main modules.", width: 2560, height: 1889 },
      { src: "/images/hr-approval-activity-detail.webp", alt: "Activity diagram for approving or rejecting a staffing plan", caption: "Activity diagram for staffing plan approval, including the required reason for rejection.", width: 2527, height: 2560 },
    ],
    documents: [{
      title: "HR Software Requirements Specification",
      url: "/docs/hr-srs-nguyen-thi-yen-nhi.pdf",
      driveUrl: "https://drive.google.com/file/d/1kwdNoiIAFemtl7joAWlKAkSIA9DnjQJ8/view?usp=sharing",
    }],
    links: [{
      title: "View in Figma",
      url: "https://www.figma.com/design/jbnlxUoEpFAQPLE23zbOV1/Project-Nhan-su?node-id=0-1&t=Tqdn5zhUagQgPyvd-1",
    }],
    sections: [
      { title: "Master data", text: "8 use cases covering organizational units and job titles." },
      { title: "Recruitment", text: "19 use cases covering staffing plans, hiring requests, campaigns and candidate sources." },
      { title: "Training", text: "9 use cases covering training plans and individual sessions." },
    ],
    reflection: "I learned to ask what should prevent an action, even for a familiar task like deleting a record. An HR manager cannot delete an organizational unit while another record refers to it. A training specialist can delete a session only before it starts.",
  },
  {
    slug: "freshlens",
    title: "FreshLens — Fruit Freshness Classification",
    role: "UI & Integration",
    year: "2026",
    context: "Academic team project · Oct 2026",
    challenge: "Present fruit classification results clearly while handling different image inputs and validation failures.",
    solution: "Connected the team’s inference pipeline to Streamlit and tested the upload and camera flows, including warnings for blurry images and unsupported fruit.",
    result: "A Streamlit interface displaying fruit type, freshness, confidence and prediction time, with updated guidance and Docker configuration.",
    image: { src: "/images/freshlens-success-detail.webp", alt: "FreshLens successful apple classification with confidence and latency" },
    documents: [],
    links: [{ title: "FreshLens GitHub repository", url: "https://github.com/vandat-snk/FreshLens/tree/Nhi" }],
    artifacts: [
      { src: "/images/freshlens-success-detail.webp", alt: "FreshLens successful apple classification with confidence and latency", caption: "Successful apple classification with freshness, confidence and prediction latency.", width: 1783, height: 849 },
      { src: "/images/freshlens-quality-warning-detail.webp", alt: "FreshLens warning for a low-quality camera image", caption: "A quality warning asks the user to retake a blurred camera image.", width: 1917, height: 865 },
      { src: "/images/freshlens-out-of-scope-detail.webp", alt: "FreshLens response to an out-of-scope image", caption: "An out-of-scope response identifies the supported fruit types.", width: 1917, height: 861 },
    ],
    sections: [
      { title: "Project context", text: "FreshLens is an academic team application for fruit freshness classification. My contribution focused on the interface and inference integration." },
      { title: "Interface and input flows", text: "I built Streamlit pages for image diagnosis, project explanation, evaluation results and team information. The diagnosis flow accepts an uploaded image or camera input." },
      { title: "Integration and feedback", text: "The interface connects to the team’s inference pipeline and displays the fruit type, freshness label, confidence and prediction time. Unsupported images and failed quality checks are handled separately." },
      { title: "State handling", text: "When the input changes, previous results are cleared to avoid displaying a prediction for the wrong image. I also updated project guidance and Docker configuration." },
    ],
    reflection: "I learned to check what the screen should clear as well as what it should display. When a user replaces a photo, the previous prediction and heatmap must disappear so the user cannot mistake them for results from the new photo.",
  },
];

export const cases: Work[] = [
  {
    slug: "an-tam-clinic-analysis",
    courseSlug: "system-analysis-and-design",
    tools: ["UML", "ERD"],
    title: "An Tâm General Clinic System",
    role: "Systems Analysis Coursework",
    year: "2026",
    context: "System Analysis and Design · Practical exam D1",
    challenge: "Model online clinic appointments alongside examinations, prescriptions, invoicing and payment, including slots taken during booking.",
    solution: "Specified a second slot check before recording an appointment, modeled ten data entities and proposed service components and APIs.",
    result: "Use case, data and sequence models with a proposed architecture and non-functional requirements.",
    image: { src: "/images/clinic-d1-use-cases.webp", alt: "An Tâm clinic use case diagram showing patients, clinic staff and payment gateway" },
    documents: [{
      title: "D1 · An Tâm Clinic",
      url: "/docs/pttk-d1-an-tam.pdf",
      driveUrl: "https://drive.google.com/file/d/1PHjzbRBANCVkd7dj7jrEyAWNGSzGLyMo/view?usp=sharing",
    }],
    artifacts: [
      { src: "/images/clinic-d1-use-cases.webp", alt: "An Tâm clinic use case diagram", caption: "Clinic actors and their use cases.", width: 1684, height: 1158 },
      { src: "/images/clinic-d1-data-model.webp", alt: "An Tâm clinic entity model", caption: "Entities and their relationships.", width: 1684, height: 1206 },
      { src: "/images/clinic-d1-booking-sequence.webp", alt: "Clinic appointment sequence with an unavailable-slot alternative", caption: "Appointment interactions and the unavailable-slot alternative.", width: 1684, height: 1162 },
      { src: "/images/clinic-d1-architecture.webp", alt: "Proposed clinic service architecture", caption: "Proposed services and infrastructure.", width: 1684, height: 790 },
    ],
    sections: [
      { title: "Scope and actors", text: "The model covers online appointments, reception, examinations, prescriptions, invoices and electronic payments." },
      { title: "Appointment use case", text: "The patient selects a specialty, doctor, date and available slot. The system rechecks availability before recording the appointment and sending confirmation." },
      { title: "Data model", text: "Ten entities represent patients, specialties, doctors, examination records, medicines, prescription details, invoices, appointments, working slots and prescriptions." },
      { title: "Sequence and architecture", text: "The appointment controller checks the selected slot and creates an appointment when it is free. The proposed architecture separates lookup, booking, payment and notification services." },
    ],
    reflection: "The exercise connects the appointment use case to its data and message flows. A second availability check addresses a slot being taken while the patient enters their details.",
  },
  {
    slug: "hotel-booking-analysis",
    courseSlug: "system-analysis-and-design",
    tools: ["UML", "ERD"],
    title: "Biển Xanh Hotel Booking System",
    role: "Systems Analysis Coursework",
    year: "2026",
    context: "Systems Analysis and Design · Practical exam D2",
    challenge: "Model hotel booking, check-in, service usage and checkout, including room availability and deposit handling.",
    solution: "Specified availability checks, a 30% deposit and payment exceptions, then modeled the data schema and service interactions.",
    result: "A set of UML, database and sequence models with proposed non-functional requirements and API endpoints.",
    image: { src: "/images/hotel-d2-use-cases.webp", alt: "Bien Xanh hotel system use case diagram showing actors and functions" },
    documents: [{
      title: "D2 · Biển Xanh Hotel",
      url: "/docs/pttk-d2-bien-xanh.pdf",
      driveUrl: "https://drive.google.com/file/d/1MA315xTrkJBbpbcmic_oWYjhAr8jBpfl/view?usp=sharing",
    }],
    artifacts: [
      { src: "/images/hotel-d2-use-cases.webp", alt: "Bien Xanh hotel system use case diagram showing actors and functions", caption: "Use case model for the Bien Xanh hotel system, grouped by actor.", width: 1684, height: 1028 },
      { src: "/images/hotel-d2-data-model.webp", alt: "Hotel booking data model with entity relationships", caption: "Entity relationships for bookings, rooms, services and invoices.", width: 1684, height: 1000 },
      { src: "/images/hotel-d2-booking-sequence.webp", alt: "Booking sequence diagram with availability and deposit interactions", caption: "Booking sequence showing availability checks, deposit confirmation and the room-unavailable path.", width: 1684, height: 1162 },
    ],
    sections: [
      { title: "Actors and scope", text: "The customer searches, books or cancels rooms and pays a deposit. Reception handles check-in, service usage and checkout. The manager maintains room prices and service categories and views monthly revenue. An external payment gateway processes deposits and refunds." },
      { title: "Booking use case", text: "The customer enters valid stay dates and a room type, selects available rooms and provides booking details. The system rechecks availability and capacity, calculates a 30% deposit and confirms after payment. If a room is no longer available or payment fails, the booking remains unconfirmed." },
      { title: "Data model", text: "The schema includes Customer, Room Type, Room, Booking, Booking Detail, Service, Service Usage and Invoice. A booking contains one or more booking details and may have an invoice. Foreign keys connect rooms, bookings and service usage." },
      { title: "Sequence and architecture", text: "The sequence follows the booking form, controller and entities through availability checks, booking creation and deposit confirmation. The proposed architecture separates room search, booking, payment and notifications, with an API gateway and a message queue for email." },
      { title: "Non-functional requirements", text: "The exercise specified a room search response under two seconds, confirmation email within one minute, and support for approximately 2,000 concurrent users during holidays. Card numbers are not stored by the system. These are design requirements from the exercise." },
    ],
    reflection: "The exercise highlights the need to recheck availability before confirmation and to separate notification failure from booking success.",
  },
];
