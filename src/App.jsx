import React from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import HomeSection from "./components/HomeSection.jsx";
import AboutSection from "./components/AboutSection.jsx";
import ItemsSection from "./components/ItemsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HomeSection />
        <AboutSection />
        <ItemsSection />
        <ContactSection />
      </main>
      <footer className="site-footer">
        <a className="wordmark wordmark--footer" href="#home">
          form<span>&</span>field
        </a>
        <p>Thoughtful things for everyday life.</p>
        <span>© {new Date().getFullYear()} Form & Field</span>
      </footer>
    </>
  );
}
