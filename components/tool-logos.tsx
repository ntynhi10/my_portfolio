import {
  siClaude, siDiagramsdotnet, siDocker, siGithub, siPostgresql,
  siPostman, siPython, siStreamlit, type SimpleIcon,
} from "simple-icons";

const brands: Record<string, SimpleIcon> = {
  "Draw.io": siDiagramsdotnet, Python: siPython, Streamlit: siStreamlit,
  GitHub: siGithub, Docker: siDocker, Postman: siPostman,
  PostgreSQL: siPostgresql, Claude: siClaude,
};

const monograms: Record<string, { letter: string; color: string }> = {
  Word: { letter: "W", color: "#2B579A" },
  PowerPoint: { letter: "P", color: "#C43E1C" },
  "SQL Server": { letter: "S", color: "#CC2927" },
  Codex: { letter: "C", color: "#10A37F" },
};

export const toolGroups = [
  { label: "Modeling & documentation", tools: ["Figma", "Draw.io", "Word", "PowerPoint"] },
  { label: "Development & data", tools: ["Python", "GitHub", "Docker", "Postman", "PostgreSQL", "SQL Server", "Streamlit", "Claude", "Codex"] },
];

function ToolLogo({ name }: { name: string }) {
  if (name === "Figma") return (
    <svg viewBox="0 0 38 57" role="img" aria-label="Figma">
      <path fill="#F24E1E" d="M9.5 0H19V19H9.5a9.5 9.5 0 0 1 0-19Z" />
      <path fill="#FF7262" d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19Z" />
      <path fill="#A259FF" d="M9.5 19H19V38H9.5a9.5 9.5 0 0 1 0-19Z" />
      <circle fill="#1ABCFE" cx="28.5" cy="28.5" r="9.5" />
      <path fill="#0ACF83" d="M9.5 38H19v9.5a9.5 9.5 0 1 1-9.5-9.5Z" />
    </svg>
  );
  const brand = brands[name];
  if (brand) return <svg viewBox="0 0 24 24" role="img" aria-label={name} fill={`#${brand.hex}`}><path d={brand.path} /></svg>;
  const mark = monograms[name];
  if (!mark) return null;
  return <svg viewBox="0 0 38 38" role="img" aria-label={name}>
    <rect width="38" height="38" rx="6" fill={mark.color} />
    <text x="19" y="27" textAnchor="middle" fill="white" fontSize="25" fontWeight="700">{mark.letter}</text>
  </svg>;
}

export function ToolLogos() {
  return <div className="tools-groups">{toolGroups.map(({ label, tools }) => (
    <div key={label}>
      <p className="skill-group-label">{label}</p>
      <ul className="tool-list">{tools.map((name) => <li className="tool-item" key={name}>
        <ToolLogo name={name} /><span>{name}</span>
      </li>)}</ul>
    </div>
  ))}</div>;
}
