import "./index.css";
import "./modern.css";

const Contact = () => {
  return (
    <section data-aos="fade-up" className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-topline">
        <p className="eyebrow">Have a good one in mind?</p>
        <span className="availability-pill">
          <span aria-hidden="true" />
          Open to remote work worldwide
        </span>
      </div>
      <h2 id="contact-title">Let’s make<br />something matter.</h2>
      <div className="contact-bottom">
        <div className="contact-message">
          <p>
            Open to frontend and product engineering roles, as well as
            thoughtful freelance projects.
          </p>
          <a className="contact-email" href="mailto:abdulqudusajape05@gmail.com">
            abdulqudusajape05@gmail.com <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-actions">
          <a
            href="/AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf"
            download="AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf"
            className="btn btn-primary"
          >
            Download CV <span aria-hidden="true">↓</span>
          </a>
          <div className="contact-socials" aria-label="Social profiles">
            <a href="https://github.com/aDevMister" target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="https://www.linkedin.com/in/abdulqudusajape/" target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="https://x.com/AbdulQudusAjape" target="_blank" rel="noopener noreferrer">
              X <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
