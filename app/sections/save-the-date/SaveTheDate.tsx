import InvitationArtwork from "../InvitationArtwork";
import ScratchDate from "./ScratchDate";
import layers from "./layers.json";
import styles from "./SaveTheDate.module.css";

const weddingDate = "2027-01-06T10:00:00+05:30";
const timeZone = "Asia/Kolkata";

export default function SaveTheDate() {
  const input = process.env.WEDDING_DATE;
  const parsed = input && /T.*(?:Z|[+-]\d{2}:\d{2})$/.test(input) ? Date.parse(input) : NaN;
  const timestamp = Number.isFinite(parsed) ? parsed : Date.parse(weddingDate);
  const dateLabel = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone,
  }).format(timestamp).replaceAll("/", "-");
  const timeLabel = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone,
  }).format(timestamp).toUpperCase() + " IST";

  return (
    <section className={styles.section} aria-labelledby="save-the-date-title">
      <InvitationArtwork
        assetDirectory="/sections/save-the-date"
        layers={layers}
        parallaxFocus={0.79}
      />
      <h2 id="save-the-date-title" className={styles.eyebrow} data-scroll-reveal="1">Save the Date</h2>
      <p className={styles.title}>
        <span data-scroll-reveal="2">Until We Say</span>{" "}
        <span data-scroll-reveal="3">Forever</span>
      </p>
      <ScratchDate dateLabel={dateLabel} timeLabel={timeLabel} timestamp={timestamp} />
    </section>
  );
}
