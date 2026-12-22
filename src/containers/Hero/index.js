import "./index.css";
import "./modern.css";
import Navbar from "../../components/Navbar";
import Projects from "../../provider/projects";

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
              <p className="availability">
                <span aria-hidden="true" />
                Available for remote roles &amp; projects worldwide
              </p>
              <p className="hero-kicker">Frontend &amp; full-stack product engineer</p>
              <h1 id="hero-title">
                AbdulQudus <span>Ajape.</span>
              </h1>
              <p className="hero-intro">
                I turn early product ideas into clear, considered web
                experiences — from the first interface to a working product.
              </p>
              <div className="hero-actions">
                <a href="#project" className="btn btn-hero">
                  Explore selected work <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="/AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf"
                  download="AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf"
                  className="cv-link"
                >
                  Download CV <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="hero-location-note">
                Working remotely with teams and clients around the world.
              </p>
            </div>
            <a
              className="hero-project"
              href={featuredProject.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View SiteCanvas, opens in a new tab"
            >
              <div className="hero-project-image">
                <img
                  src={featuredProject.img}
                  alt="SiteCanvas Open Graph generator preview"
                  fetchpriority="high"
                />
              </div>
              <div className="hero-project-caption">
                <div>
                  <span className="eyebrow">Selected work / 01</span>
                  <strong>SiteCanvas</strong>
                </div>
                <span className="hero-project-arrow" aria-hidden="true">↗</span>
              </div>
            </a>
          </div>
          <ul className="proof-strip" aria-label="Core capabilities">
            <li>Product-minded engineering</li>
            <li>React &amp; Next.js</li>
            <li>TypeScript</li>
            <li>Remote worldwide</li>
          </ul>
        </section>
      </main>
    </>
  );
};

export default Hero;
