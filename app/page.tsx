import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { About, Stats } from "@/components/About";
import Services from "@/components/Services";
import { Attorneys, News, Testimonials } from "@/components/Carousels";
import Process from "@/components/Process";
import Cases from "@/components/Cases";
import { Partners, Pricing } from "@/components/Pricing";
import { Contact, Newsletter } from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-gold px-5 py-3 text-white focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Stats />
        <Services />
        <Attorneys />
        <Process />
        <Partners />
        <Cases />
        <Testimonials />
        <Pricing />
        <Contact />
        <News />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
