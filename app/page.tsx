import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutHero from "@/components/AboutHero";
import Services from "@/components/Services";
import ServicesPlatforms from "@/components/ServicesPlatforms";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <Services />
      
      <AboutHero />

      <ServicesPlatforms />

      <Footer />

    </main>
  );
}
