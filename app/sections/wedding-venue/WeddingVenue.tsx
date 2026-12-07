import InvitationArtwork from "../InvitationArtwork";
import layers from "./layers.json";
import styles from "./WeddingVenue.module.css";

const destination = "Sapthapadi Palace, 15/18 Chord Road, Rajajinagar Industrial Town, Bengaluru, Karnataka 560044";
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&dir_action=navigate`;

export default function WeddingVenue() {
  return (
    <section className={styles.section} aria-labelledby="wedding-venue-title">
      <InvitationArtwork
        assetDirectory="/sections/wedding-venue"
        layers={layers}
        artworkHeight={1670}
      />
      <h2 id="wedding-venue-title" className={styles.eyebrow} data-scroll-reveal="1">The Venue</h2>
      <p className={styles.heading} data-scroll-reveal="2">Where We Celebrate</p>
      <h3 className={styles.venueName} data-scroll-reveal="1">Sapthapadi Palace</h3>
      <address className={styles.address} data-scroll-reveal="2">
        West of Chord Road,<br />
        Rajajinagar, Bangalore,<br />
        Karnataka &ndash; 560010
      </address>
      <a className={styles.directions} href={directions} target="_blank" rel="noopener noreferrer" data-scroll-reveal="3">
        Get Directions
      </a>
      <p className={styles.closing}>
        <span data-scroll-reveal="1">Awaiting Your</span>{" "}
        <span data-scroll-reveal="2">Gracious Presence</span>
      </p>
    </section>
  );
}
