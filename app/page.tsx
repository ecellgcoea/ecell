import About from "@/components/section/About";
import Hero from "@/components/section/Hero";
import Events from "@/components/section/Events"
import Blogs from "@/components/section/Blogs";
import Speaker from "@/components/section/Speaker";
import Team from "@/components/section/Team"
import Contact from "@/components/section/Contact";
import Faq from "@/components/section/Faq";
export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Events />
      <Blogs />
      <Speaker />
      <Team />
      <Contact />
      <Faq />
    </div>
  );
}
