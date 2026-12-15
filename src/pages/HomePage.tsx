import { Hero, SignatureStrip } from "../components/Hero";
import { MeetCapri } from "../sections/MeetCapri";
import { Pathways } from "../sections/Pathways";
import { Treatments } from "../sections/Treatments";
import { Credibility } from "../sections/Credibility";
import { Concierge } from "../sections/Concierge";
import { Booking } from "../sections/Booking";
import { Locations } from "../sections/Locations";
import { Editorial } from "../sections/Editorial";
import { Faq } from "../sections/Faq";
import { Contact } from "../sections/Connect";
import { sections } from "../data/site";

export function HomePage() {
  const showEditorial = sections.showJournalPreview || sections.showShopFavorites;
  return (
    <>
      <Hero />
      {sections.signatureStrip && <SignatureStrip />}
      {sections.meetCapri && <MeetCapri />}
      {sections.pathways && <Pathways />}
      {sections.treatments && <Treatments />}
      {sections.credibility && <Credibility />}
      {sections.concierge && <Concierge />}
      {sections.booking && <Booking />}
      {sections.locations && <Locations />}
      {showEditorial && <Editorial />}
      {sections.faq && <Faq />}
      {sections.contact && <Contact />}
    </>
  );
}
