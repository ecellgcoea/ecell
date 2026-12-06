import About from "@/components/section/About";
import Hero from "@/components/section/Hero";
import Events from "@/components/section/Events"
import Speaker from "@/components/section/Speaker";
import Team from "@/components/section/Team"
import Contact from "@/components/section/Contact";
export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Events />
      <Speaker />
      <Team />
      <Contact />
    </div>
  );
}
