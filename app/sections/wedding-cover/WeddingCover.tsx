import InvitationArtwork from "../InvitationArtwork";
import layers from "./layers.json";
import styles from "./WeddingCover.module.css";

export default function WeddingCover() {
  return (
    <section className={styles.cover} aria-labelledby="wedding-cover-title">
      <InvitationArtwork
        assetDirectory="/sections/wedding-cover"
        layers={layers}
        parallaxFocus={0.71}
        priority
      />
      <p className={styles.invitation} data-scroll-reveal="1">You are cordially invited to</p>
      <h1 id="wedding-cover-title" className={styles.title}>
        <span className={styles.article} data-scroll-reveal="1">The</span>{" "}
        <span className={styles.wedding} data-scroll-reveal="2">Wedding</span>{" "}
        <span className={styles.ceremony} data-scroll-reveal="3">Ceremony</span>
      </h1>
    </section>
  );
}
