import BrandRevealHero from "../components/home/BrandRevealHero";
import EditorialStory from "../components/home/EditorialStory";

export default function LandingPage({ onNavigate, registrationStats }) {
  return (
    <main className="overflow-x-clip">
      <BrandRevealHero onNavigate={onNavigate} />
      <EditorialStory
        onNavigate={onNavigate}
        registrationStats={registrationStats}
      />
    </main>
  );
}
