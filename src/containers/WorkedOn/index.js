import './index.css';
import "./modern.css";
import Projects from '../../provider/projects';

const caseStudyDetails = {
  1: {
    problem: "Social preview images need to reflect a site's identity and suit each platform.",
    approach: "Start with a website URL, extract its brand identity and refine the result in a live editor.",
    built: "An Open Graph image generator with platform previews and export-ready metadata.",
    outcome: "A clear workflow from a website URL to a share-ready social image.",
  },
  2: {
    problem: "Early product ideas need structure before teams commit to building them.",
    approach: "Bring idea validation, scope definition and product specification into one discovery flow.",
    built: "A product discovery platform with structured product-spec generation.",
    outcome: "A considered product brief to guide the next stage of development.",
  },
  3: {
    problem: "The people commissioning and delivering work need a shared view of each job.",
    approach: "Keep the scope, updates, approvals and billing together in one record per job.",
    built: "A work platform for sharing scope, photos, progress, approvals and invoices.",
    outcome: "A single, practical record that keeps clients and service providers aligned.",
  },
  4: {
    problem: "Creating a professional certificate calls for precise layout and a dependable export.",
    approach: "Use a live canvas editor for drag-and-drop layout and custom styling.",
    built: "A certificate generator with real-time preview and high-resolution PDF export.",
    outcome: "A flexible way to design and export a finished certificate.",
  },
};

const services = [
  {
    title: "Product web apps",
    description: "From discovery tools to focused SaaS experiences, build the interface around a useful product flow.",
  },
  {
    title: "Marketing websites",
    description: "Responsive, considered websites and landing pages that make a product easier to understand.",
  },
  {
    title: "UI engineering",
    description: "Reusable React components, thoughtful interaction states and consistent design systems.",
  },
];

const process = [
  ["01", "Understand", "Align on the people, purpose and constraints behind the work."],
  ["02", "Shape", "Turn the brief into a clear structure, interface direction and build plan."],
  ["03", "Build", "Develop the experience in focused steps, keeping details and edge cases in view."],
  ["04", "Refine", "Test across screen sizes, improve the finish and prepare the work to ship."],
];

const skillGroups = [
  {
    title: "Frontend",
    skills: ["JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Styled Components"],
  },
  {
    title: "Product engineering",
    skills: ["Supabase", "RESTful APIs", "Canvas API", "Fabric.js", "Zustand", "OpenAI API"],
  },
  {
    title: "Tools & collaboration",
    skills: ["Git & GitHub", "Figma", "Postman", "Vercel", "Shadcn/ui", "Framer Motion"],
  },
];

const WorkedOn = ({ aos }) => (
  <>
    <section
      data-aos={aos}
      className="project-section"
      id="project"
      aria-labelledby="project-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">A selection of recent work</p>
          <h2 id="project-title">Built to make<br />good ideas useful.</h2>
        </div>
        <p className="section-intro">
          Product interfaces and web experiences shaped around the people who use them.
        </p>
      </div>

      <div className="case-study-list">
        {Projects.slice(0, 4).map((project, index) => {
          const projectName = project.title.split(" - ")[0];
          const details = caseStudyDetails[project.id];

          return (
            <article className="case-study" key={project.id}>
              <a
                className="case-image-link"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${projectName}, opens in a new tab`}
              >
                <img
                  src={project.img}
                  alt={`${projectName} project preview`}
                  loading="lazy"
                  decoding="async"
                />
                <span className="image-corner-label">0{index + 1} / 04</span>
              </a>
              <div className="case-content">
                <div className="case-heading-row">
                  <div>
                    <p className="eyebrow">Case study / 0{index + 1}</p>
                    <h3>{projectName}</h3>
                  </div>
                  <a
                    className="round-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${projectName}, opens in a new tab`}
                  >
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <dl className="case-details">
                  <div><dt>The challenge</dt><dd>{details.problem}</dd></div>
                  <div><dt>The approach</dt><dd>{details.approach}</dd></div>
                  <div><dt>What was built</dt><dd>{details.built}</dd></div>
                  <div><dt>Outcome</dt><dd>{details.outcome}</dd></div>
                </dl>
                <div className="case-stack">
                  <span className="eyebrow">Stack</span>
                  <p>{project.tools.split(" ").join(" · ")}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="other-work">
        <div className="other-work-heading">
          <div>
            <p className="eyebrow">More work</p>
            <h3>Other projects</h3>
          </div>
          <p>More interfaces, products and web experiences.</p>
        </div>
        <div className="other-project-grid">
          {Projects.slice(4).map((project) => {
            const title = project.title.split(" - ")[0];
            const content = (
              <>
                <img src={project.img} alt="" loading="lazy" decoding="async" />
                <span className="other-project-copy">
                  <span className="other-project-title">{title}</span>
                  <span className="other-project-type">
                    {project.url ? "View project" : "In development"}
                    {project.url && <span aria-hidden="true"> ↗</span>}
                  </span>
                </span>
              </>
            );

            return project.url ? (
              <a
                className="other-project-card"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                key={project.id}
                aria-label={`View ${title}, opens in a new tab`}
              >
                {content}
              </a>
            ) : (
              <div className="other-project-card" key={project.id}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>

    <section
      data-aos={aos}
      className="services-section"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Ways I can help</p>
          <h2 id="services-title">Good thinking.<br />Careful execution.</h2>
        </div>
        <p className="section-intro">
          Practical engineering for products that need both a clear direction and a thoughtful interface.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service, index) => (
          <article className="service-card" key={service.title}>
            <span className="service-number">0{index + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>

    <section
      data-aos={aos}
      className="process-section"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">A considered process</p>
          <h2 id="process-title">From first question<br />to finished detail.</h2>
        </div>
        <p className="section-intro">Clear communication and purposeful decisions at every step.</p>
      </div>
      <ol className="process-grid">
        {process.map(([number, title, description]) => (
          <li className="process-step" key={number}>
            <span className="process-number">{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>

    <section
      data-aos={aos}
      className="skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Tools of the trade</p>
          <h2 id="skills-title">Skills &amp; stack.</h2>
        </div>
        <p className="section-intro">
          A flexible toolkit for building interfaces, connecting product features and collaborating with teams.
        </p>
      </div>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  </>
);

export default WorkedOn;
