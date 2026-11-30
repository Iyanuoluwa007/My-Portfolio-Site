import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Recognition from "@/components/Recognition";
import Contact from "@/components/Contact";
import { getOpenSourceStats } from "@/lib/openSource";

// Re-render at most once a day so the open-source figures stay current.
export const revalidate = 86400;

export default async function Home() {
  const openSource = await getOpenSourceStats();
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Publications />
      <Recognition openSource={openSource} />
      <Contact />
    </>
  );
}
