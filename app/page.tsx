import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import ValuesSection from "@/components/ValuesSection";
import CaseStudySection from "@/components/Casestudysection";
import JournalSection from "@/components/JournalSection";
import TestimonialSection from "@/components/TestimonialSection";
import CallToActionSection from "@/components/CallToActionSection";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <div className="bg-[url('/images/gradient-background.png')] bg-cover bg-top bg-no-repeat">
        <Navbar />
        <HeroSection />
      </div>

      <FeatureSection />
      <ValuesSection />

    <CaseStudySection />
    <JournalSection />
    <TestimonialSection />
    <CallToActionSection />
    <Footer />
    </main>
  );
}