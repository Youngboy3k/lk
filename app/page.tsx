import { Hero } from "@/components/sections/Hero";
import { Featured } from "@/components/sections/Featured";
import { Stats } from "@/components/sections/Stats";
import { Path } from "@/components/sections/Path";
import { Method } from "@/components/sections/Method";
import { Services } from "@/components/sections/Services";
import { Experience } from "@/components/sections/Experience";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Closer } from "@/components/sections/Closer";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { MotionStage } from "@/components/motion/MotionStage";

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Stats />
      <Path />
      <Method />
      <Services />
      <Experience />
      <About />
      <Testimonials />
      <Closer />
      <Faq />
      <Contact />
      <MotionStage />
    </>
  );
}
