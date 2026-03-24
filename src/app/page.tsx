import { Hero } from "@/components/hero";
import { MissionSection } from "@/components/mission-section";
import { GalleryPreview } from "@/components/gallery-preview";
import { CTASection } from "@/components/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <MissionSection />
      <GalleryPreview />
      <CTASection />
    </>
  );
}
