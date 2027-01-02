import './index.css';
import "./modern.css";
import Projects from '../../provider/projects';
import { ArrowUpRight } from "../../components/Icons";

const caseStudyDetails = {
  1:{problem:"Social preview images need to reflect a site’s identity and suit each platform.",approach:"Start with a website URL, extract its brand identity and refine the result in a live editor.",built:"An Open Graph image generator with platform previews and export-ready metadata.",outcome:"A clear workflow from a website URL to a share-ready social image."},
  2:{problem:"Early product ideas need structure before teams commit to building them.",approach:"Bring idea validation, scope definition and product specification into one discovery flow.",built:"A product discovery platform with structured product-spec generation.",outcome:"A considered product brief to guide the next stage of development."},
  3:{problem:"The people commissioning and delivering work need a shared view of each job.",approach:"Keep the scope, updates, approvals and billing together in one record per job.",built:"A work platform for sharing scope, photos, progress, approvals and invoices.",outcome:"A single, practical record that keeps clients and service providers aligned."},
  4:{problem:"Creating a professional certificate calls for precise layout and a dependable export.",approach:"Use a live canvas editor for drag-and-drop layout and custom styling.",built:"A certificate generator with real-time preview and high-resolution PDF export.",outcome:"A flexible way to design and export a finished certificate."},5:{problem:"Daily worship tools are scattered across apps, making prayer times, Quran reading and adhkar harder to keep in one calm routine.",approach:"Bring the essentials into one responsive, installable web app with a clear, distraction-light interface.",built:"Sunnah Companion, with prayer times, Quran reading, adhkar, stories and interactive quizzes.",outcome:"A single companion for daily worship and learning, usable across phone and desktop."},9:{problem:"A makeup artist needs a premium presence that shows her work clearly and turns enquiries into bookings.",approach:"Lead with portfolio imagery, clear service catalogues and a direct booking path.",built:"Dobbiz Signature, a booking site for a Houston makeup artist specialising in bridal, soft glam and gele.",outcome:"A polished storefront that presents services and portfolio work and guides clients to book."},13:{problem:"Useful products are hard to discover among endless listings, and gift buying often feels like guesswork.",approach:"Curate collections such as The Edit, Gifting, Home and Desk, with category browsing and considered picks.",built:"The Good Find, a curated discovery storefront with collections, curated picks and outbound product links.",outcome:"A calmer way to discover useful, giftable and better-made products worth finding."}, 14:{problem:"A premium fragrance house needed more than a catalogue: choosing a scent and placing an order had to feel as considered as the products themselves.",approach:"Lead with editorial storytelling and scent discovery, keep the collections calm and easy to browse, and meet customers where they already buy — on WhatsApp.",built:"Réwà Scents, a responsive fragrance storefront with curated collections, product discovery, a basket and WhatsApp ordering, plus an owner admin area for running the shop.",outcome:"A premium, unhurried route from first impression to order, with the owner able to manage the storefront behind the scenes."}, 15:{problem:"Everyday coordination is scattered across chat, email, calendar and task tools, with consequential actions needing human approval.",approach:"Build a Nigeria-first personal agent on free tiers with approval cards, verified completion and honest limits.",built:"Qynvar, with streaming chat, tasks and calendar, command palette, plans with approval, documents, voice replies and an Academic Studio.",outcome:"One coordinated workspace where intention goes in, handled work comes out, and decisions stay with the owner."},
};

const services = [
  {title:"SaaS dashboards & AI products",description:"Hire a SaaS dashboard developer for data-rich admin interfaces, fintech dashboards and AI product interfaces in JavaScript, React, Next.js and TypeScript."},
  {title:"Landing pages & website redesign",description:"Landing page development and website redesign that make a product easier to understand, trust and buy — responsive, fast and conversion-focused."},
  {title:"Bug fixes, performance & docs",description:"Frontend bug fixes, web performance optimisation, Core Web Vitals, SEO, accessibility, developer documentation and reusable React components."},
];

const process = [
  ["01","Understand","Align on the people, purpose and constraints behind the work."],
  ["02","Shape","Turn the brief into a clear structure, interface direction and build plan."],
  ["03","Build","Develop the experience in focused steps, keeping details and edge cases in view."],
  ["04","Refine","Test across screen sizes, improve the finish and prepare the work to ship."],
];

const skillGroups = [
  {title:"Frontend",skills:["JavaScript (ES6+)","TypeScript","React.js","Next.js","Tailwind CSS","Styled Components"]},
  {title:"Performance & docs",skills:["Web Performance","Core Web Vitals","SEO","Accessibility","Developer Documentation","Technical Writing"]},
  {title:"AI, SaaS & fintech",skills:["Prompt Engineering","OpenAI API","Supabase","REST APIs","SaaS Dashboards","Fintech Interfaces"]},{title:"Tools & collaboration",skills:["Git & GitHub","Figma","Postman","Vercel","Shadcn/ui","Framer Motion"]},
];

const WorkedOn = ({ aos }) => (
  <>
    <section data-aos={aos} className="project-section" id="project" aria-labelledby="project-title">
      <div className="section-heading">
        <div><p className="eyebrow">A selection of recent work</p><h2 id="project-title">Built to make<br />good ideas useful.</h2></div>
        <p className="section-intro">Product interfaces and web experiences shaped around the people who use them.</p>
      </div>
      <div className="case-study-list">
        {[14, 4, 13, 2, 1, 3, 9, 5, 15].map((id) => Projects.find((p) => p.id === id)).filter(Boolean).map((project, index) => {
          const projectName = project.title.split(" - ")[0];
          const details = caseStudyDetails[project.id];
          return (
            <article className="case-study" key={project.id}>
              <a className="case-image-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${projectName}, opens in a new tab`}>
                <img src={project.img} alt={`${projectName} frontend product interface preview by AbdulQudus Ajape, Frontend Engineer`} loading="lazy" decoding="async" />
                <span className="image-corner-label">0{index + 1} / 09</span>
              </a>
              <div className="case-content">
                <div className="case-heading-row">
                  <div><p className="eyebrow">Case study / 0{index + 1}</p><h3>{projectName}</h3></div>
                  <a className="round-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${projectName}, opens in a new tab`}><span aria-hidden="true"><ArrowUpRight /></span></a>
                </div>
                <dl className="case-details">
                  <div><dt>The challenge</dt><dd>{details.problem}</dd></div>
                  <div><dt>The approach</dt><dd>{details.approach}</dd></div>
                  <div><dt>What I built</dt><dd>{details.built}</dd></div>
                  <div><dt>The outcome</dt><dd>{details.outcome}</dd></div>
                </dl>
                <div className="case-meta">
                  <p className="case-stack">{project.stack}</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight /></a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="other-projects">
        <h3>Other work</h3>
        <ul>
          {Projects.filter((p) => ![14, 4, 13, 2, 1, 3, 9, 5, 15].includes(p.id)).map((project) => (
            <li key={project.id}>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                <span>{project.title}</span><span>{project.stack}</span><ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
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

caseStudyDetails[5]={problem:"Daily worship tools are scattered across apps, making prayer times, Quran reading and adhkar harder to keep in one calm routine.",approach:"Bring the essentials into one responsive, installable web app with a clear, distraction-light interface.",built:"Sunnah Companion, with prayer times, Quran reading, adhkar, stories and interactive quizzes.",outcome:"A single companion for daily worship and learning, usable across phone and desktop."};
caseStudyDetails[9]={problem:"A makeup artist needs a premium presence that shows her work clearly and turns enquiries into bookings.",approach:"Lead with portfolio imagery, clear service catalogues and a direct booking path.",built:"Dobbiz Signature, a booking site for a Houston makeup artist specialising in bridal, soft glam and gele.",outcome:"A polished storefront that presents services and portfolio work and guides clients to book."};
caseStudyDetails[13]={problem:"Useful products are hard to discover among endless listings, and gift buying often feels like guesswork.",approach:"Curate collections such as The Edit, Gifting, Home and Desk, with category browsing and considered picks.",built:"The Good Find, a curated discovery storefront with collections, curated picks and outbound product links.",outcome:"A calmer way to discover useful, giftable and better-made products worth finding."};
