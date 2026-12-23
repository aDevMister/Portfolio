import "./index.css";
import "./modern.css";
import { useState } from "react";
const resumePath = "/AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="top-nav-container">
        <a href="#top" className="logo" aria-label="AbdulQudus Ajape, home">
          AA<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`menu-list-container${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <ul>
            <li><a href="#project" onClick={() => setMenuOpen(false)}>Work</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#books" onClick={() => setMenuOpen(false)}>Books</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
          <a
            href={resumePath}
            download="AbdulQudus_Ajape_Frontend_Engineer_Resume.pdf"
            className="btn btn-resume"
          >
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
};
export default Navbar;
