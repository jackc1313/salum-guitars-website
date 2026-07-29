import { CtaBar } from "../../components";

import { BioSection } from "./BioSection";
import { HeroSection } from "./HeroSection";
import { MiniContacts } from "./MiniContacts";

export const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <CtaBar />
      <BioSection />
      <CtaBar />
      <MiniContacts />
    </div>
  );
};
