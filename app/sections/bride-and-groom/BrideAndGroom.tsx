import InvitationArtwork from "../InvitationArtwork";
import layers from "./layers.json";
import styles from "./BrideAndGroom.module.css";

export default function BrideAndGroom() {
  return (
    <section className={styles.section} aria-labelledby="bride-and-groom-title">
      <p className={styles.eyebrow} data-scroll-reveal="1">Two hearts, one destiny</p>
      <h2 id="bride-and-groom-title" className={styles.heading} data-scroll-reveal="2">
        Bride &amp; Groom
      </h2>
      <p className={styles.names}>
        <span className={styles.groom} data-scroll-reveal="1">Anoop</span>{" "}
        <span className={styles.ampersand} data-scroll-reveal="2">&amp;</span>{" "}
        <span className={styles.bride} data-scroll-reveal="3">Roopa</span>
      </p>
      <InvitationArtwork
        assetDirectory="/sections/bride-and-groom"
        layers={layers}
        alt="Anoop and Roopa in gold-framed portraits above a flower-decorated wedding swing."
      />
    </section>
  );
}
