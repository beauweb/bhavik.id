import Hero from "@/components/sections/Hero";
import Marquee from "@/components/ui/Marquee";
import WordPressContributor from "@/components/sections/WordPressContributor";
import ChromeExtensions from "@/components/sections/ChromeExtensions";
import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import Stack from "@/components/sections/Stack";
import Experience from "@/components/sections/Experience";
import Terminal from "@/components/sections/Terminal";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Capabilities />
        <Stack />
        <WordPressContributor />
        <ChromeExtensions />
        <Experience />
        <Terminal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
