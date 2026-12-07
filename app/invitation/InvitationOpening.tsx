"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import InvitationScrollMotion from "./InvitationScrollMotion";
import styles from "./InvitationOpening.module.css";

export default function InvitationOpening({ children }: { children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [opened, setOpened] = useState(false);
  const [introRequested, setIntroRequested] = useState(false);
  const [intro, setIntro] = useState<"ready" | "loading" | "playing" | "unavailable">("ready");
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [audioError, setAudioError] = useState(false);

  useEffect(() => {
    if (opened) content.current?.focus({ preventScroll: true });
  }, [opened]);

  function openInvitation() {
    video.current?.pause();
    setOpened(true);
  }

  async function startOpening() {
    setIntroRequested(true);
    void playMusic();
    if (intro === "unavailable") {
      openInvitation();
      return;
    }

    const player = video.current;
    if (!player) {
      setIntro("unavailable");
      return;
    }

    setIntro("loading");
    try {
      await player.play();
    } catch {
      setIntro("unavailable");
    }
  }

  async function playMusic() {
    const player = audio.current;
    if (!player?.paused) return;

    setAudioError(false);
    try {
      if (player.error) player.load();
      await player.play();
    } catch {
      setAudioError(true);
    }
  }

  function toggleMute() {
    const player = audio.current;
    if (!player) return;
    const nextMuted = !player.muted && !player.paused;
    player.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) void playMusic();
  }

  function skipOpening() {
    void playMusic();
    openInvitation();
  }

  return (
    <>
      <audio
        ref={audio}
        src="/invitation/wedding-instrumental.wav"
        preload="auto"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setAudioError(true);
        }}
      />
      {!opened && (
        <section className={styles.opening} aria-labelledby="invitation-opening-title">
          <h1 id="invitation-opening-title" className="sr-only">Anoop &amp; Roopa&apos;s Wedding Invitation</h1>
          <div className={styles.videoStage}>
            <video
              ref={video}
              className={styles.video}
              src="/invitation/opening.mp4"
              poster="/invitation/opening-poster.jpg"
              width={720}
              height={1280}
              preload="auto"
              playsInline
              muted
              aria-label="Wedding invitation opening video"
              onPlaying={() => setIntro("playing")}
              onEnded={openInvitation}
              onError={() => setIntro("unavailable")}
            />
            {intro !== "playing" && (
              <div className={styles.openingAction}>
                {intro === "unavailable" && <p role="status">The opening video is unavailable.</p>}
                <button
                  className={styles.openButton}
                  type="button"
                  onClick={startOpening}
                  disabled={intro === "loading"}
                >
                  {intro === "loading" ? "Loading Video…" : "Open Invitation"}
                </button>
              </div>
            )}
            {introRequested && (
              <button className={styles.skipButton} type="button" onClick={skipOpening}>
                Skip Video
              </button>
            )}
          </div>
        </section>
      )}
      <div ref={content} className={styles.content} hidden={!opened} tabIndex={-1}>
        {children}
      </div>
      {opened && (
        <>
          <InvitationScrollMotion root={content} />
          <div className={styles.music}>
            <button
              className={styles.musicButton}
              type="button"
              aria-label={playing && !muted ? "Mute music" : "Unmute music"}
              onClick={toggleMute}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 9v6h4l5 4V5L7 9H3Z" />
                {playing && !muted ? (
                  <path d="M16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" />
                ) : (
                  <path d="m16 10 5 5m0-5-5 5" />
                )}
              </svg>
            </button>
            {audioError && <p className={styles.musicStatus} role="status">Music is unavailable.</p>}
          </div>
        </>
      )}
    </>
  );
}
