import React from "react";
import ScrollSpy from "./components/ScrollSpy";
import SkipToContent from "./components/SkipToContent";

import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Blog from "./sections/Blog";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

export default function App() {
  // ScrollSpy sadece ana sayfada aktif
  return (
    <div className="relative">
      <SkipToContent />
      <ScrollSpy ids={["#hero", "#projects", "#blog", "#contact"]} />

      <section id="hero">
        <Hero />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="blog">
        <Blog />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </div>
  );
}
