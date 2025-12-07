import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { ProblemSolution } from "@/components/ProblemSolution";
import { ProcessSteps } from "@/components/ProcessSteps";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ReviewMarquee } from "@/components/ReviewMarquee";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { ServiceArea } from "@/components/ServiceArea";
import { Footer } from "@/components/Footer";
import { FloatingAction } from "@/components/FloatingAction";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <TrustBar />
      <ProblemSolution />
      <ProcessSteps />
      <WhyChooseUs />
      <ReviewMarquee />
      <Pricing />
      <FAQ />
      <ServiceArea />
      <Footer />
      <FloatingAction />
    </main>
  );
}
