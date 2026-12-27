import { About, Education, Footer, Hero, Nav, Projects } from "@/components/portfolio";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="site home">
      <div className="opening-curtain" aria-hidden="true">
        <div className="opening-curtain-back" />
        <div className="opening-curtain-front">
          <div className="opening-curtain-labels"><span>{profile.shortName}.</span><span>Portfolio</span></div>
          <div className="opening-count" />
          <div className="opening-progress" />
        </div>
      </div>
      <div className="bar" aria-hidden="true" />
      <Nav />
      <main><Hero /><About /><Education /><Projects /></main>
      <Footer />
    </div>
  );
}
