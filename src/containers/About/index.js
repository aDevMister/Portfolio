import "./index.css";
import "./modern.css";

const About = ({ aos }) => (
    <section data-aos={aos} className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-kicker">
        <p className="eyebrow">About — Frontend Engineer &amp; AI Prompt Engineer</p>
        <span aria-hidden="true">AA</span>
      </div>
      <div className="about-copy">
        <h2 id="about-title">
          I care about how a product works, feels and fits into someone’s day.
        </h2>
        <div className="about-text">
          <p>
            I’m AbdulQudus, a Frontend Engineer and AI Prompt Engineer with 4+ years of experience since 2022 who enjoys taking
            an idea from a rough brief to an interface people can use. My work
            spans SaaS dashboards, fintech interfaces, AI products, landing pages, website redesign, developer documentation and customer-facing websites.
          </p>
          <p>
            I work primarily with JavaScript, React, Next.js and TypeScript, with a focus on web performance, accessibility and
            thoughtful UI, reusable components and integrations with
            the services behind a product.
          </p>
        </div>
      </div>
    </section>
);

export default About;
