import './index.css';
import "./modern.css";

const Footer = () => (
  <footer className="footer">
    <a className="footer-mark" href="#top" aria-label="Back to top">AA<span>.</span></a>
    <p>Designed and built by AbdulQudus Ajape.</p>
    <a href="#top">Back to top ↑</a>
    <span>© {new Date().getFullYear()}</span>
  </footer>
);

export default Footer;
