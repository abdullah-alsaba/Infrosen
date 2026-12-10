import { Navbar } from "@/components/layout/Navbar";
import { Achievements } from "@/components/sections/Achievements";
import { Advantages } from "@/components/sections/Advantages";
import { Affiliate } from "@/components/sections/Affiliate";
import { Benefit } from "@/components/sections/Benefit";
import { Countries } from "@/components/sections/Countries";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Payments } from "@/components/sections/Payments";
import { Services } from "@/components/sections/Services";
import { Steps } from "@/components/sections/Steps";
import { Story } from "@/components/sections/Story";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Achievements />
        <Services />
        <Steps />
        <Story />
        <Affiliate />
        <WhyChooseUs />
        <Features />
        <Payments />
        <Benefit />
        <Advantages />
        <Testimonials />
        <Countries />
        <Faq />
      </main>
    </>
  );
}
