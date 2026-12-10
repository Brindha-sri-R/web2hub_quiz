import HeroIntro from "../components/home/HeroIntro";
import StorySection from "../components/home/StorySection";

export default function LandingPage({ onNavigate, registrationStats }) {
  return (
    <main className="overflow-x-clip">
      <HeroIntro
        onNavigate={onNavigate}
        registrationStats={registrationStats}
      />
      <StorySection
        onNavigate={onNavigate}
        registrationStats={registrationStats}
      />
    </main>
  );
}
