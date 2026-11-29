import React from "react";
import { DaysSection } from "@/components/DaysSection";
import { DetailsSection } from "@/components/DetailsSection";
import { InvitationSection } from "@/components/InvitationSection";
import { OpeningSection } from "@/components/OpeningSection";
import { RsvpSection } from "@/components/RsvpSection";
import { SaveTheDateSection } from "@/components/SaveTheDateSection";
import { UsSection } from "@/components/UsSection";
import { WeekendReelSection } from "@/components/WeekendReelSection";
import { WildwoodShell } from "@/components/WildwoodShell";

export default function HomePage() {
  return (
    <WildwoodShell>
      <OpeningSection />
      <InvitationSection />
      <UsSection />
      <SaveTheDateSection />
      <DaysSection />
      <DetailsSection />
      <WeekendReelSection />
      <RsvpSection />
    </WildwoodShell>
  );
}
