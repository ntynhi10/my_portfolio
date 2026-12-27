import type { CSSProperties } from "react";

export function PortfolioWord() {
  return (
    <h1 className="portfolio-word" aria-label="Portfolio">
      {Array.from("PORTFOLIO", (letter, index) => (
        <span key={index} aria-hidden="true" style={{ "--i": index } as CSSProperties}>
          <span className="portfolio-letter">{letter}</span>
        </span>
      ))}
    </h1>
  );
}
