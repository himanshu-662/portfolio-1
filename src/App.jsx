import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import StickyHeader from "@/components/StickyHeader";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import YoutubeHighlight from "@/components/YoutubeHighlight";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function App() {
  return (
    <div className="w-full relative bg-[#050506] text-[#f4f3ef] min-h-screen selection:bg-[#e5a93c] selection:text-[#050506]">
      <StickyHeader />

      {/* Hero Scrollytelling Section */}
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>

      {/* Main Architectural Editorial Sections */}
      <main className="w-full relative bg-[#050506] text-[#f4f3ef] bg-architectural-grid">
        <Projects />
        <Skills />
        <Experience />
        <YoutubeHighlight />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}
