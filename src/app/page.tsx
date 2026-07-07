import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Cta } from "@/components/sections/cta";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <TechStack />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
