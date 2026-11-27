import Navbar from "./components/Navbar";
import About from "./components/About";
import Achievements from "./components/Achievements";
import BackToTop from "./components/BackToTop";
import Certificates from "./components/Certificates";
import CodingPractice from "./components/CodingPractice";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Skills from "./components/Skills";
import Stats from "./components/Stats";

// The app now renders the complete portfolio sections and global footer controls.
export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <CodingPractice />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Certificates />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
