import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RTDModel from "./components/RTDModel";
import Sectors from "./components/Sectors";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <Navbar />
      <Hero />
      <RTDModel />
      <Sectors />
      <Services />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
