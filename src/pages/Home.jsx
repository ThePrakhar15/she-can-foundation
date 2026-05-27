import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from"../components/Stats";
import AboutPreview from "../components/AboutPreview";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import FAQ from "../components/FAQ";


function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <stats />
      <AboutPreview />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}

export default Home;