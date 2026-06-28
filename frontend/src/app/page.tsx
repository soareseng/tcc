import { Navbar } from "@/layouts/navbar";
import { Hero } from "@/features/landing/components/hero";
import { Stats } from "@/features/landing/components/stats";
import { Features } from "@/features/landing/components/features";
import { HowItWorks } from "@/features/landing/components/how-it-works";
import { Science } from "@/features/landing/components/science";
import { Cta } from "@/features/landing/components/cta";
import { Footer } from "@/layouts/footer";
import { RedirectAuthenticated } from "@/components/redirect-authenticated";

export default function Home() {
  return (
    <>
      <RedirectAuthenticated />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Science />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
