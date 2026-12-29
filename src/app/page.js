import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Recognition from "@/components/Recognition";
import Contact from "@/components/Contact";
import { getOpenSourceStats } from "@/lib/openSource";
import { getZenodoStats } from "@/lib/zenodo";

// Refreshed at 12am UK time by /api/refresh, and at most hourly on visits so
// figures that GitHub publishes late still appear the same day.
export const revalidate = 3600;

export default async function Home() {
  const [openSource, zenodo] = await Promise.all([getOpenSourceStats(), getZenodoStats()]);
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Publications zenodo={zenodo} />
      <Recognition openSource={openSource} />
      <Contact />
    </>
  );
}
