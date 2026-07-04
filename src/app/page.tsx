import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Team from "@/components/Team";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import Engagement from "@/components/Engagement";
import WhoWeWork from "@/components/WhoWeWork";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-ink">
      <Header />
      <Hero />
      <TrustBar />
      <Team />
      <Approach />
      <Services />
      <Engagement />
      <WhoWeWork />
      <Contact />
      <Footer />
    </main>
  );
}
