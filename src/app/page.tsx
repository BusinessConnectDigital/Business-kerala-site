import AppDownload from "@/components/AppDownload";
import Community from "@/components/Community";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Membership from "@/components/Membership";
import Moments from "@/components/Moments";
import Opportunities from "@/components/Opportunities";
import Partners from "@/components/Partners";
import Sponsors from "@/components/Sponsors";
import Stalls from "@/components/Stalls";

export default function Home() {
  return (
    <main>
      <Hero />
      <Sponsors />
      <Community />
      <Features />
      <Opportunities />
      <Partners />
      <Stalls />
      <Membership />
      <Moments />
      <AppDownload />
      <Faq />
      <Footer />
    </main>
  );
}
