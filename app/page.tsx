import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { Recruit } from "@/components/Recruit";
import { Team } from "@/components/Team";
import { Why } from "@/components/Why";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero /><About /><Experience /><Recruit /><Team /><Why /><Faq /><Contact />
      </main>
      <Footer />
    </>
  );
}
