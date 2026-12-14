import React from "react";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import TechnicalExpertise from "./components/TechnicalExpertise/TechnicalExpertise";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Education from "./components/Education/Education";
import Certifications from "./components/Certifications/Certifications";
// import Achievements from "./components/Achievements/Achievements";
import GitHubActivity from "./components/GitHubActivity/GitHubActivity";
import Testimonials from "./components/Testimonials/Testimonials";
import Resume from "./components/Resume/Resume";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import PageLoader from "./components/PageLoader/PageLoader";
import ScrollReveal from "./components/ScrollReveal/ScrollReveal";
import GoogleAnalytics from "./components/GoogleAnalytics/GoogleAnalytics.jsxGoogleAnalytics";

function App() {
  return (
    <>
      <PageLoader />
      <ScrollReveal />

      <Header />

      <main>
        <Hero />
        <About />
        <TechnicalExpertise />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        {/* <Achievements /> */}
        <GitHubActivity />
        <Testimonials />
        <Resume />
        <Contact />
      </main>
      <GoogleAnalytics />
      <Footer />

      <ScrollToTop />
      <CustomCursor />
    </>
  );
}

export default App;
