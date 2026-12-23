import "./App.css";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Aos from "aos";
import {
  Hero,
  About,
  WorkedAt,
  WorkedOn,
  Books,
  Contact,
  Footer,
} from "./containers/index";
import "./responsive.css";
import "./enhance";

function App() {
  useEffect(() => {
    Aos.init({
      duration: 600,
      once: true,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }, []);

  return (
    <div className="App">
      <Hero aos="fade-up" />
      <div className="container">
        <WorkedOn aos="fade-up" />
        <About aos="fade-up" />
        <WorkedAt aos="fade-up" />
        <Books />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
