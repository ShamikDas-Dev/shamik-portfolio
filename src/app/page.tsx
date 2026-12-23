import { AboutPreview } from "@/components/AboutPreview";
import { Footer } from "@/components/Footer";
import { HashScroll } from "@/components/HashScroll";
import { Hero } from "@/components/Hero";
import { HomeIntro } from "@/components/HomeIntro";
import { ParallaxBlock } from "@/components/ParallaxBlock";
import { SelectedWork } from "@/components/SelectedWork";
import { StackSection } from "@/components/StackSection";

export default function HomePage() {
  return (
    <>
      <HashScroll />
      <Hero />
      <div className="scrollable">
        <HomeIntro />
        <SelectedWork />
        <ParallaxBlock offset={36}>
          <StackSection />
        </ParallaxBlock>
        <AboutPreview />
        <Footer />
      </div>
    </>
  );
}
