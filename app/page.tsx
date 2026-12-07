import InvitationOpening from "./invitation/InvitationOpening";
import WeddingCover from "./sections/wedding-cover/WeddingCover";
import BrideAndGroom from "./sections/bride-and-groom/BrideAndGroom";
import SaveTheDate from "./sections/save-the-date/SaveTheDate";
import WeddingEvents from "./sections/wedding-events/WeddingEvents";
import WeddingVenue from "./sections/wedding-venue/WeddingVenue";

export default function Home() {
  return (
    <InvitationOpening>
      <main>
        <WeddingCover />
        <BrideAndGroom />
        <SaveTheDate />
        <WeddingEvents />
        <WeddingVenue />
      </main>
    </InvitationOpening>
  );
}
