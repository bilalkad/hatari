import { Hero } from "@/components/sections/Hero";
import { TwoArmSplit } from "@/components/sections/TwoArmSplit";
import { SecurityPreview } from "@/components/sections/SecurityPreview";
import { RecruitmentPreview } from "@/components/sections/RecruitmentPreview";
import { WhyHatari } from "@/components/sections/WhyHatari";
import { Process } from "@/components/sections/Process";
import { CtaBand } from "@/components/sections/CtaBand";

export default function Home() {
  return (
    <main>
      <Hero />
      <TwoArmSplit />
      <SecurityPreview />
      <RecruitmentPreview />
      <WhyHatari />
      <Process />
      <CtaBand />
    </main>
  );
}
