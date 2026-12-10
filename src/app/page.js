import { Navbar } from "@/components/layout/Navbar";
import { Achievements } from "@/components/sections/Achievements";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Achievements />
        <Services />
        <Steps />
      </main>
    </>
  );
}
