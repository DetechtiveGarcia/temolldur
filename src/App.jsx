import "./App.module.css";
import { Link } from "@/components/ui/link";
import { Logo } from "@/components/ui/logo";
import {
  HeroSection,
  MarqueeSection,
  ListenSection,
  DiscographySection,
  AboutMeSection,
  ServicesSection,
  BookingsListSection,
  CalendarSection,
} from "@/components/sections";

function App() {
  return (
    <>
      <header>
        <div>
          <Logo />
          <nav>
            <Link href="" label="lyssna" />
            <Link href="" label="diskografi" />
            <Link href="" label="om mig" />
            <Link href="" label="tjänster" />
          </nav>
          <button>Boka</button>
        </div>
      </header>
      <main>
        <HeroSection />
        <MarqueeSection/>
        <ListenSection />
        <DiscographySection />
        <AboutMeSection />
        <ServicesSection />
        <BookingsListSection/>
        <CalendarSection />
      </main>
    </>
  );
}

export default App;
