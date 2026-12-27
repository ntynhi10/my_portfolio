import portrait from "@/public/images/portrait-cutout.webp";
import { PreviewImage } from "@/components/preview-image";
import { SiteNav } from "@/components/site-nav";
import { ProjectsSection } from "@/components/projects-section";
import { homeProjects } from "@/data/work-collections";
import { LinkArrow } from "@/components/link-arrow";
import { PortfolioWord } from "@/components/portfolio-word";
import { MotionDot } from "@/components/viewport-motion";
import { RotatingRoles } from "@/components/rotating-roles";
import { profile } from "@/data/portfolio";
import { ToolLogos } from "@/components/tool-logos";

export function Nav({ detail = false }: { detail?: boolean }) {
  return <SiteNav detail={detail} shortName={profile.shortName} />;
}

export function Hero() {
  return (
    <header id="top" className="hero">
      <div className="wrap">
        <PortfolioWord />
        <div className="herorow">
          <div className="hero-name">
            <div className="name">{profile.nameLines.map((line, index) => <span key={line}>{index > 0 ? " " : ""}{line}</span>)}</div>
            <div className="role">{profile.role}<br />{profile.student}</div>
            <RotatingRoles phrases={profile.rotating} />
          </div>
          <div className="portrait">
            <PreviewImage src={portrait.src} fallbackSrc={profile.portrait} alt={"Portrait of " + profile.name}
              width={portrait.width} height={portrait.height} preload fetchPriority="high" unoptimized />
          </div>
          <div className="hero-message">
            <p>{profile.tagline}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export function About() {
  return (
    <section id="about" className="about section">
      <div className="wrap about-inner rv">
        <div className="about-copy">
          <h2 className="section-heading wipe"><span className="hl">About me</span><MotionDot /></h2>
          <div className="about-text">
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="about-languages">
            <h3>Languages</h3>
            <dl>
              {profile.languages.map(({ name, proficiency }) => (
                <div key={name}><dt>{name}</dt><dd>{proficiency}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        <div className="skills">
          {profile.skills.filter((skill) => skill.title !== "Tools").map((skill) => (
            <div className="skill" key={skill.title}>
              <h3>{skill.title}</h3>
              <div className="skill-groups">
                {skill.groups.map((group) => (
                  <div className="skill-group" key={group.label || skill.title}>
                    {group.label && <p className="skill-group-label">{group.label}</p>}
                    <ul className="skill-tags">
                      {group.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="skill tools-skill">
            <h3>Tools</h3>
            <ToolLogos />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="education section">
      <div className="wrap education-inner rv">
        <h2 className="section-heading wipe"><span className="hl">Education &amp;<br />certificates</span><MotionDot /></h2>
        <div className="education-list">
          <div className="degree">
            <h3>{profile.education.degree}</h3>
            <p className="degree-specialization">Specialization in {profile.education.specialization}</p>
            <div>{profile.education.school}</div>
            <div>{profile.education.period}</div>
          </div>
          {profile.certificates.map((certificate) => (
            <div className="certificate" key={certificate.title}>
              <strong>{certificate.title}</strong>
              <a
                href={certificate.driveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View certificate for ${certificate.title} on Google Drive (opens in a new tab)`}
              >
                View certificate <LinkArrow direction="external" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return <ProjectsSection {...homeProjects()} />;
}

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner rv">
        <p className="thanks">Thank you for visiting</p>
        <h2 className="wipe">Let’s connect and create value together<MotionDot /></h2>
        <a className="btn email-btn" href={"mailto:" + profile.email}>Email me</a>
        <div className="footer-links">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <a href={"tel:" + profile.phone.replace(/^0/, "+84")}>{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
      </div>
    </footer>
  );
}
