import InvitationArtwork from "../InvitationArtwork";
import layers from "./layers.json";
import styles from "./WeddingEvents.module.css";

const events = [
  { name: "Wedding Ceremony", time: "10:00 AM", value: "10:00" },
  { name: "Reception", time: "07:15 PM", value: "19:15" },
  { name: "Dinner", time: "08:00 PM", value: "20:00" },
];

export default function WeddingEvents() {
  return (
    <section className={styles.section} aria-labelledby="wedding-events-title">
      <InvitationArtwork
        assetDirectory="/sections/wedding-events"
        layers={layers}
        artworkHeight={1670}
      />
      <p className={styles.eyebrow} data-scroll-reveal="1">Our Wedding</p>
      <h2 id="wedding-events-title" className={styles.title} data-scroll-reveal="2">Events</h2>
      <ol className={styles.schedule} aria-label="Wedding schedule, local time">
        {events.map(({ name, time, value }, index) => (
          <li key={name} className={styles.event} data-scroll-reveal={index + 1}>
            <h3 className={styles.eventName}>{name}</h3>
            <p className={styles.eventTime}>
              <time dateTime={value}>{time}</time> onwards
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
