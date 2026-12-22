import './index.css';
import "./modern.css";
import Projects from '../../provider/projects';
import { ArrowUpRight } from "../../components/Icons";

const caseStudyDetails = {
  1:{problem:"Social preview images need to reflect a site’s identity and suit each platform.",approach:"Start with a website URL, extract its brand identity and refine the result in a live editor.",built:"An Open Graph image generator with platform previews and export-ready metadata.",outcome:"A clear workflow from a website URL to a share-ready social image."},
  2:{problem:"Early product ideas need structure before teams commit to building them.",approach:"Bring idea validation, scope definition and product specification into one discovery flow.",built:"A product discovery platform with structured product-spec generation.",outcome:"A considered product brief to guide the next stage of development."},
  3:{problem:"The people commissioning and delivering work need a shared view of each job.",approach:"Keep the scope, updates, approvals and billing together in one record per job.",built:"A work platform for sharing scope, photos, progress, approvals and invoices.",outcome:"A single, practical record that keeps clients and service providers aligned."},
  4:{problem:"Creating a professional certificate calls for precise layout and a dependable export.",approach:"Use a live canvas editor for drag-and-drop layout and custom styling.",built:"A certificate generator with real-time preview and high-resolution PDF export.",outcome:"A flexible way to design and export a finished certificate."},
};

const services = [
  {title:"Product web apps",description:"From discovery tools to focused SaaS experiences, I build the interface around a useful product flow."},
  {title:"Websites & portfolios",description:"Clear, distinctive marketing sites that make the offer easy to understand and the next step obvious."},
  {title:"Full-stack delivery",description:"Frontend work connected to the backend services, data and deployment needed to make it a real product."},
  {title:"Interface refinement",description:"Responsive polish, interaction details and performance improvements that make an existing product feel considered."},
];

const process = [
  ["01","Understand","We clarify the goal, audience and constraints so the work solves the right problem."],
  ["02","Shape","I map the product flow and interface, then agree what belongs in the first useful version."],
  ["03","Build","I develop in clear stages, sharing progress and decisions as the product takes form."],
  ["04","Refine","We review the details, test the important journeys and prepare a confident launch."],
];

const skillGroups = [
  {title:"Frontend",skills:["React","Next.js","TypeScript","JavaScript","HTML & CSS","Responsive design"]},
  {title:"Backend & data",skills:["Node.js","Express","REST APIs","MongoDB","PostgreSQL","Supabase"]},
  {title:"Product & delivery",skills:["Product thinking","UI engineering","Git & GitHub","Vercel","Testing & debugging","Remote collaboration"]},
];

const WorkedOn = ({ aos }) => (
  <>
    <section data-aos={aos} className="projects-section" id="project" aria-labelledby="projects-title">
      <div className="section-heading">
        <div><p className="eyebrow">Selected work</p><h2 id="projects-title">Projects.</h2></div>
        <p className="section-intro">A few products I’ve designed and built, from early product thinking through to a working interface.</p>
      </div>
      <div className="project-grid">
        {Projects.map((project, index) => {
          const details = caseStudyDetails[project.id];
          return (
            <article className="project-card" key={project.id}>
              <a className="project-image" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title}, opens in a new tab`}>
                <img src={project.img} alt={`${project.title} project preview`} loading="lazy" />
                <span className="project-arrow" aria-hidden="true"><ArrowUpRight /></span>
              </a>
              <div className="project-meta"><span>0{index + 1}</span><span>{project.stack}</span></div>
              <h3><a href={project.url} target="_blank" rel="noopener noreferrer">{project.title}</a></h3>
              <p className="project-summary">{project.summary}</p>
              {details && (
                <details className="case-study">
                  <summary>Case notes</summary>
                  <dl>
                    <div><dt>Problem</dt><dd>{details.problem}</dd></div>
                    <div><dt>Approach</dt><dd>{details.approach}</dd></div>
                    <div><dt>Built</dt><dd>{details.built}</dd></div>
                    <div><dt>Outcome</dt><dd>{details.outcome}</dd></div>
                  </dl>
                </details>
              )}
            </article>
          );
        })}
      </div>
    </section>
    <section data-aos={aos} className="services-section" id="services" aria-labelledby="services-title">
      <div className="section-heading">
        <div><p className="eyebrow">Ways I can help</p><h2 id="services-title">Good thinking.<br />Careful execution.</h2></div>
        <p className="section-intro">Practical engineering for products that need both a clear direction and a thoughtful interface.</p>
      </div>
      <div className="service-grid">
        {services.map((service, index) => (
          <article className="service-card" key={service.title}>
            <span className="service-number">0{index + 1}</span><h3>{service.title}</h3><p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
    <section data-aos={aos} className="process-section" id="process" aria-labelledby="process-title">
      <div className="section-heading">
        <div><p className="eyebrow">A considered process</p><h2 id="process-title">From first question<br />to finished detail.</h2></div>
        <p className="section-intro">Clear communication and purposeful decisions at every step.</p>
      </div>
      <ol className="process-grid">
        {process.map(([number, title, description]) => (
          <li className="process-step" key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{description}</p></li>
        ))}
      </ol>
    </section>
    <section data-aos={aos} className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="section-heading">
        <div><p className="eyebrow">Tools of the trade</p><h2 id="skills-title">Skills &amp; stack.</h2></div>
        <p className="section-intro">A flexible toolkit for building interfaces, connecting product features and collaborating with teams.</p>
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
