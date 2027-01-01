import About from "@/components/section/About";
import Hero from "@/components/section/Hero";
import Events from "@/components/section/Events"
import Blogs from "@/components/section/Blogs";
import Speaker from "@/components/section/Speaker";
import Faculty from "@/components/section/Faculty";
import Team from "@/components/section/Team"
import Contact from "@/components/section/Contact";
import Faq from "@/components/section/Faq";
import Footer from "@/components/section/Footer";
export default function Home() {
  return (
    <div id="top">
      <Hero />
      <About />
      <Events />
      <Blogs />
      <Speaker />
      <Faculty />
      <Team />
      <Contact />
      <Faq />
      <Footer />
    </div>
  );
}
