import { Header } from "@/components/layout/header";
import { MobileNav } from "@/components/layout/mobile-nav";
import { WelcomeSection } from "@/components/dashboard/welcome-section";
import { VoiceAssistantCard } from "@/components/dashboard/voice-assistant-card";
import { ServiceCards } from "@/components/dashboard/service-cards";
import { SampleQuestions } from "@/components/dashboard/sample-questions";
import { Footer } from "@/components/dashboard/footer";

export default function Home() {
  return (
    <main className="flex-1">
      <Header />
      <div className="max-w-7xl mx-auto w-full px-4 pb-20 md:pb-0">
        <WelcomeSection />
        <VoiceAssistantCard />
        <ServiceCards />
        <SampleQuestions />
      </div>
      <Footer />
      <MobileNav />
    </main>
  );
}
