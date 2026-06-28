
import Image from "next/image";
import HeroSection from "../components/HeroSection";
import FeatureCourses from "../components/FeatureCourses";
import WhyChooseUs from "../components/WhyChooseUs";
import InfiniteMovingCardsDemo from "../components/InfiniteMovingCardsDemo";
import CardHoverEffectDemo from "../components/CardHoverEffectDemo";
import AnimatedToolDemo from "../components/AnimatedToolDemo";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <main className="min-h-screen bg-black/96 antialiased bg-grid-white/[0.02]"> 
      <HeroSection/>
      <FeatureCourses/>
      <WhyChooseUs/>
      <InfiniteMovingCardsDemo/>
      <CardHoverEffectDemo/>
      <AnimatedToolDemo/>
      <Footer/>
    </main>
  );
}
