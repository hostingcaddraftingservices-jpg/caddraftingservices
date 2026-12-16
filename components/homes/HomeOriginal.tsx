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

export default function HomeOriginal() {
  return (
    <main className="site-original bg-white">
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
