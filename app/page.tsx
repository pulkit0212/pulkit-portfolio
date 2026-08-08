import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Experience } from "@/components/home/Experience";
import { CaseStudies } from "@/components/home/CaseStudies";
import { OtherProjects } from "@/components/home/OtherProjects";
import { Skills } from "@/components/home/Skills";
import { Exploring } from "@/components/home/Exploring";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export const dynamic = "force-static";

export default function Home() {
  return (
    <div className="min-h-full lg:pl-[var(--rail)]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="cv-auto">
          <Experience />
        </div>
        <div className="cv-auto">
          <CaseStudies />
        </div>
        <div className="cv-auto">
          <OtherProjects />
        </div>
        <div className="cv-auto">
          <Skills />
        </div>
        <div className="cv-auto">
          <Exploring />
        </div>
        <div className="cv-auto">
          <About />
        </div>
        <div className="cv-auto">
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
