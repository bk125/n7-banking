import ScrollReveal from "./components/ScrollReveal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import CoreBanking from "./components/CoreBanking";
import PaperlessCTA from "./components/PaperlessCTA";
import Ticker from "./components/Ticker";
import DigitalBanking from "./components/DigitalBanking";
import PaperlessCTA2 from "./components/PaperlessCTA2";
import Insights from "./components/Insights";
import CaseStudies from "./components/CaseStudies";
import PaperlessCTA3 from "./components/PaperlessCTA3";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <Navbar />
      <Hero />
      <Solutions />
      <CoreBanking />
      <PaperlessCTA />
      <Ticker />
      <DigitalBanking />
      <PaperlessCTA2 />
      <Insights />
      <CaseStudies />
      <PaperlessCTA3 />
      <Footer />
    </main>
  );
}
