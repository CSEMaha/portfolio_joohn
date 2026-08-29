import { useState } from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Process from "./components/Process";
import Footer from "./components/Footer";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Preloader logoText="JD." onFinish={() => setLoaded(true)} />
      {loaded && (
        <div className="bg-navy">
          <Navbar />
          <Hero />
          <About />
          <Process />
          {/* Projects section placeholder — plug in your project grid here */}
          <section id="projects" className="bg-navy px-6 py-24 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-mist">
              Projects section goes here
            </p>
          </section>
          <Footer />
        </div>
      )}
    </>
  );
}
