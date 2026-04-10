import { About } from "@/components/secttions/about";
import { Hero } from "@/components/secttions/hero";
import { Projects } from "@/components/secttions/projects";
import { Contact } from "lucide-react";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      {/* <FeaturedProject /> */}
      <Projects projects={projects} />
      <About />
      <Contact />
      
      
    </div>
  );
}
