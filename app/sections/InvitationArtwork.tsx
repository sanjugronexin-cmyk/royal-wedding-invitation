import type { CSSProperties } from "react";
import Image from "next/image";
import styles from "./InvitationArtwork.module.css";

type ArtworkLayer = {
  name: string;
  left: number;
  top: number;
  width: number;
  height: number;
  parallax?: number;
  revealFrom?: string;
  depthPlane?: string;
  float?: number;
};

type InvitationArtworkProps = {
  assetDirectory: string;
  layers: ArtworkLayer[];
  alt?: string;
  priority?: boolean;
  artworkWidth?: number;
  artworkHeight?: number;
  parallaxFocus?: number;
};

export default function InvitationArtwork({
  assetDirectory,
  layers,
  alt,
  priority = false,
  artworkWidth = 941,
  artworkHeight = 1671,
  parallaxFocus,
}: InvitationArtworkProps) {
  const groundedLayers = layers.filter(({ depthPlane }) => depthPlane === "grounded");

  function renderLayer({ name, left, top, width, height, parallax, revealFrom, float }: ArtworkLayer) {
    return (
      <Image
        key={name}
        data-layer={name}
        data-parallax-depth={parallax}
        data-floating-lantern={float}
        data-lantern-anchor={float ? (top + height / 2) / artworkHeight : undefined}
        data-scroll-reveal={revealFrom === "left" ? "1" : revealFrom === "right" ? "2" : undefined}
        data-reveal-from={revealFrom}
        className={styles.layer}
        src={`${assetDirectory}/${name}.png`}
        alt=""
        width={width}
        height={height}
        priority={priority && name === "sky"}
        unoptimized
        style={{
          insetInlineStart: `${(left / artworkWidth) * 100}%`,
          insetBlockStart: `${(top / artworkHeight) * 100}%`,
          inlineSize: `${(width / artworkWidth) * 100}%`,
          blockSize: `${(height / artworkHeight) * 100}%`,
          "--parallax-depth": parallax,
        } as CSSProperties}
      />
    );
  }

  return (
    <div
      className={styles.artwork}
      data-parallax-track={groundedLayers.length || layers.some(({ parallax }) => parallax !== undefined) ? "" : undefined}
      data-parallax-focus={parallaxFocus}
      style={{ aspectRatio: `${artworkWidth} / ${artworkHeight}` }}
      role={alt ? "img" : undefined}
      aria-label={alt}
      aria-hidden={alt ? undefined : true}
    >
      {layers.map((layer) => {
        if (layer.depthPlane !== "grounded") return renderLayer(layer);
        if (layer !== groundedLayers[0]) return null;
        return (
          <div key="grounded" className={styles.depthPlane} data-parallax-grounded="">
            {groundedLayers.map(renderLayer)}
          </div>
        );
      })}
    </div>
  );
}
