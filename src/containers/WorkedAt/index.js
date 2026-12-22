import './index.css';
import "./modern.css";
import experience from '../../provider/experience';

const WorkedAt = ({ aos }) => (
  <section
    data-aos={aos}
    className="experience-section"
    id="experience"
    aria-labelledby="experience-title"
  >
    <div className="section-heading">
      <div>
        <p className="eyebrow">Where I’ve worked</p>
        <h2 id="experience-title">Experience.</h2>
      </div>
      <p className="section-intro">
        Product and web engineering across company teams and digital products.
      </p>
    </div>
    <ol className="experience-list">
      {[...experience].sort((a, b) => b.id - a.id).map((job) => (
        <li className="experience-item" key={job.id}>
          <p className="experience-period">
            {job.startDate} — {job.endDate}
          </p>
          <div className="experience-details">
            <h3>{job.title}</h3>
            {job.url ? (
              <a
                className="experience-company"
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {job.company} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <p className="experience-company">{job.company}</p>
            )}
            <ul>
              {job.tasks.map((task) => (
                <li key={task.id}>{task.details}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default WorkedAt;

