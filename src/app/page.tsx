import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Websites from "@/components/Websites";
import CaseStudies from "@/components/CaseStudies";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <main className="overflow-x-clip">
        <Experience />
        <Services />
        <Websites />
        <CaseStudies />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
