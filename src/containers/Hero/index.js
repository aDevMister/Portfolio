import "./index.css";
import "./modern.css";
import Navbar from "../../components/Navbar";
import Projects from "../../provider/projects";
import { ArrowDown, ArrowUpRight } from "../../components/Icons";

const Hero = ({ aos }) => {
  const featuredProject = Projects[0];
  return (
    <>
      <Navbar />
      <a className="skip-link" href="#project">Skip to selected work</a>
      <main id="main-content">
        <section data-aos={aos} className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-body container">
            <div className="body-wrapper">
              <p className="availability"><span aria-hidden="true" />Available for remote roles &amp; projects worldwide</p>
              <p className="hero-kicker">Frontend Engineer &amp; AI Prompt Engineer — React, Next.js, TypeScript</p>
              <h1 id="hero-title">AbdulQudus <span>Ajape.</span></h1>
              <p className="hero-intro">I build JavaScript, React, Next.js and TypeScript SaaS dashboards, fintech interfaces, AI products and landing pages — fast, responsive and considered, from first interface to working product.</p>
              <div className="hero-actions">
                <a href="#project" className="btn btn-hero">Explore selected work <ArrowUpRight /></a>
                <a href="/AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf" download="AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf" className="cv-link">Download CV <ArrowDown /></a>
              </div>
              <p className="hero-location-note">Hire a freelance frontend developer for SaaS dashboards, website redesign, bug fixes, performance and developer documentation — remote worldwide.</p>
            </div>
            <a className="hero-project" href={featuredProject.url} target="_blank" rel="noopener noreferrer" aria-label="View SiteCanvas, opens in a new tab">
              <div className="hero-project-image"><img src={featuredProject.img} alt="SiteCanvas AI-powered Open Graph image generator for developers and founders, built with React and TypeScript" fetchpriority="high" /></div>
              <div className="hero-project-caption">
                <div><span className="eyebrow">Selected work / 01</span><strong>SiteCanvas</strong></div>
                <span className="hero-project-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </div>
            </a>
          </div>
          <div className="hero-proof" aria-label="Experience summary">
            <span><strong>3+</strong> years building for the web</span>
            <span><strong>SaaS, AI &amp; fintech</strong> product delivery</span>
            <span><strong>Remote</strong> collaboration worldwide</span>
          </div>
        </section>
      </main>
    </>
  );
};

export default Hero;
