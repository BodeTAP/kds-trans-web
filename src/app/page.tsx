import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import SocialProof from "@/components/social-proof";
import ProblemSolution from "@/components/problem-solution";
import Services from "@/components/services";
import WhyUs from "@/components/why-us";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq";
import LeadForm from "@/components/lead-form";
import LocationSection from "@/components/location-section";
import Footer from "@/components/footer";
import StickyCta from "@/components/sticky-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <ProblemSolution />
        <Services />
        <WhyUs />
        <Testimonials />
        <FAQ />
        <LeadForm />
        <LocationSection />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
