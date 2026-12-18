import About from "@/components/About";
import FaqContact from "@/components/FaqContact";
import GlobalPresence from "@/components/GlobalPresence";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Standards from "@/components/Standards";
import TechStack from "@/components/TechStack";
import Testimonials from "@/components/Testimonials";

// .stack-sections (in globals.css) gives every section a rounded bottom
// that overlaps the next section, like stacked cards.
export default function HomeOriginal() {
  return (
    <main className="site-original stack-sections bg-alabaster">
      <Hero />
      <TechStack />
      <About />
      <Services />
      <Industries />
      <Standards />
      <Process />
      <GlobalPresence />
      <Testimonials />
      <FaqContact />
    </main>
  );
}