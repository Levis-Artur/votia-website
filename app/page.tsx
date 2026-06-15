import { About } from "@/components/About";
import { Collection } from "@/components/Collection";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InstagramSection } from "@/components/InstagramSection";
import { Process } from "@/components/Process";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Collection />
        <About />
        <Process />
        <InstagramSection />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
