import { AppHeader } from "@/components/layout/AppHeader";
import { AppFooter } from "@/components/layout/AppFooter";
import { HeroSection } from "@/components/home/HeroSection";
import { MiniLessonCard } from "@/components/home/MiniLessonCard";
import { VoicePreviewCard } from "@/components/home/VoicePreviewCard";
import { TranslatorCard } from "@/components/home/TranslatorCard";
import { CulturePreviewCard } from "@/components/home/CulturePreviewCard";
import { ModuleRoadmap } from "@/components/home/ModuleRoadmap";
import { PrivacySection } from "@/components/home/PrivacySection";

export function HomeExperience() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1">
        <HeroSection />
        <MiniLessonCard />
        <VoicePreviewCard />
        <TranslatorCard />
        <CulturePreviewCard />
        <ModuleRoadmap />
        <PrivacySection />
      </main>
      <AppFooter />
    </div>
  );
}
