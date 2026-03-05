import { Hero } from "@/components/home/Hero";
import { FeaturedGear } from "@/components/home/FeaturedGear";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { HowItWorks } from "@/components/home/HowItWorks";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedGear />
      <CategoryShowcase />
      <HowItWorks />
    </>
  );
}
