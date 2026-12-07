"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Countdown from "./Countdown";
import plaque from "./ScratchDate.module.css";

const surfaceWidth = 540;
const surfaceHeight = 256;
const revealCoverage = 0.12;

const confetti = Array.from({ length: 25 }, (_, index) => {
  const angle = Math.PI * index / 24;
  const distance = 19 + (index * 7 % 20);
  return {
    "--pop-x": `${(Math.cos(angle) * distance).toFixed(2)}cqw`,
    "--pop-y": `${(-Math.sin(angle) * distance).toFixed(2)}cqw`,
    "--pop-spin": `${(index % 2 ? 1 : -1) * (155 + index * 19)}deg`,
    "--pop-delay": `${(index * 17) % 85}ms`,
  } as CSSProperties;
});

type Point = { x: number; y: number };

export default function ScratchDate({
  dateLabel,
  timeLabel,
  timestamp,
}: {
  dateLabel: string;
  timeLabel: string;
  timestamp: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeStroke = useRef<{ id: number; previous: Point } | null>(null);
  const dragged = useRef(false);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  function position(event: PointerEvent<HTMLButtonElement>): Point {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) * surfaceWidth / bounds.width,
      y: (event.clientY - bounds.top) * surfaceHeight / bounds.height,
    };
  }

  function startStroke(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    dragged.current = false;
    activeStroke.current = { id: event.pointerId, previous: position(event) };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function scratch(event: PointerEvent<HTMLButtonElement>) {
    const stroke = activeStroke.current;
    if (!stroke || stroke.id !== event.pointerId) return;

    const point = position(event);
    if (Math.hypot(point.x - stroke.previous.x, point.y - stroke.previous.y) < 1) return;

    const context = canvasRef.current?.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    context.strokeStyle = "#956015";
    context.lineWidth = 58;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(stroke.previous.x, stroke.previous.y);
    context.lineTo(point.x, point.y);
    context.stroke();

    stroke.previous = point;
    if (!dragged.current) {
      dragged.current = true;
      setStarted(true);
    }
  }

  function endStroke(event: PointerEvent<HTMLButtonElement>) {
    if (activeStroke.current?.id !== event.pointerId) return;
    activeStroke.current = null;
    if (!dragged.current) return;

    const context = canvasRef.current?.getContext("2d", { willReadFrequently: true });
    if (!context) return;
    const { data } = context.getImageData(0, 0, surfaceWidth, surfaceHeight);
    let scratched = 0;
    for (let alpha = 3; alpha < data.length; alpha += 4) {
      if (data[alpha] >= 128) scratched++;
    }
    if (scratched / (surfaceWidth * surfaceHeight) >= revealCoverage) setRevealed(true);
  }

  return (
    <>
      <div className={plaque.plaque} data-scroll-reveal="1">
        <div className={`${plaque.flower} ${plaque.flowerLeft}`} aria-hidden="true" />
        <div className={`${plaque.flower} ${plaque.flowerRight}`} aria-hidden="true" />
        <div className={plaque.frame} aria-hidden="true" />
        <div className={plaque.ornament} aria-hidden="true"><span /><span /><span /></div>
        <div className={`${plaque.ornament} ${plaque.ornamentBottom}`} aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className={plaque.surface}>
          <p className={plaque.date} aria-live="polite">
            {revealed && (
              <time dateTime={new Date(timestamp).toISOString()}>
                <span className={plaque.revealDay}>{dateLabel}</span>
                <span className={plaque.revealTime}>{timeLabel}</span>
              </time>
            )}
          </p>
          {!revealed && (
            <button
              type="button"
              className={plaque.scratchButton}
              aria-label="Reveal the wedding date"
              onPointerDown={startStroke}
              onPointerMove={scratch}
              onPointerUp={endStroke}
              onPointerCancel={() => { activeStroke.current = null; }}
              onClick={(event) => {
                if (event.detail === 0) setRevealed(true);
              }}
            >
              <canvas ref={canvasRef} width={surfaceWidth} height={surfaceHeight} aria-hidden="true" />
              {!started && (
                <span className={plaque.scratchHint} aria-hidden="true">
                  Scratch to Reveal<br />the Date
                </span>
              )}
            </button>
          )}
        </div>
        {revealed && (
          <div className={plaque.confetti} aria-hidden="true">
            {confetti.map((piece, index) => <span key={index} style={piece} />)}
          </div>
        )}
      </div>
      <Countdown timestamp={revealed ? timestamp : null} />
    </>
  );
}
