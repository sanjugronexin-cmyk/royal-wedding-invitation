"use client";

import { useLayoutEffect, type RefObject } from "react";

type ScrollOffset = { ornament: number; foreground: number; lanternTop: number };

export default function InvitationScrollMotion({ root }: { root: RefObject<HTMLDivElement | null> }) {
  useLayoutEffect(() => {
    const invitation = root.current;
    if (!invitation || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stopMotion: (() => void) | undefined;

    function configureMotion() {
      stopMotion?.();
      stopMotion = undefined;
      if (reducedMotion.matches || !invitation) return;

      const revealTargets = invitation.querySelectorAll<HTMLElement>("[data-scroll-reveal]");
      const artwork = invitation.querySelectorAll<HTMLElement>("[data-parallax-track]");
      const lanternTracks = new Map([...artwork].map((element) => [
        element,
        [...element.querySelectorAll<HTMLElement>("[data-lantern-anchor]")].map((lantern) => ({
          element: lantern,
          anchor: Number(lantern.dataset.lanternAnchor),
          rate: 0.72 + Number(lantern.dataset.floatingLantern) * 0.11,
        })),
      ]));
      const lanterns = [...lanternTracks.values()].flat();
      const active = new Map<HTMLElement, ScrollOffset>();
      let frame = 0;
      let idleTimer = 0;

      function update() {
        frame = 0;
        const viewport = window.innerHeight;
        const offsets = [...active].map(([element, previous]) => {
          const { top, width, height } = element.getBoundingClientRect();
          const progress = (viewport - 2 * top - height) / (viewport + height);
          const ornamentTarget = Math.max(-1, Math.min(1, progress)) * Math.min(27, width * 0.042);
          const focus = Number(element.dataset.parallaxFocus || 0);
          const foregroundProgress = (viewport * 0.84 - top - height * focus) / (viewport * 0.88);
          const foregroundDistance = focus > 0.75 ? Math.min(10, width * 0.024) : Math.min(18, width * 0.04);
          const foregroundTarget = focus ? Math.max(0, Math.min(1, foregroundProgress)) * foregroundDistance : 0;
          const ornamentMoving = Math.abs(ornamentTarget - previous.ornament) > 0.08;
          const foregroundMoving = Math.abs(foregroundTarget - previous.foreground) > 0.08;
          const lanterns = lanternTracks.get(element) ?? [];
          const lanternMoving = lanterns.length > 0 && Math.abs(top - previous.lanternTop) > 0.25;
          const offset = {
            ornament: ornamentMoving ? previous.ornament + (ornamentTarget - previous.ornament) * 0.25 : ornamentTarget,
            foreground: foregroundMoving ? previous.foreground + (foregroundTarget - previous.foreground) * 0.21 : foregroundTarget,
            lanternTop: lanternMoving ? previous.lanternTop + (top - previous.lanternTop) * 0.62 : top,
          };
          return { element, offset, lanterns, width, height, moving: ornamentMoving || foregroundMoving || lanternMoving };
        });

        for (const { element, offset, lanterns, width, height } of offsets) {
          active.set(element, offset);
          element.style.setProperty("--scroll-parallax", `${offset.ornament.toFixed(2)}px`);
          element.style.setProperty("--foreground-parallax", `${offset.foreground.toFixed(2)}px`);
          for (const lantern of lanterns) {
            const center = offset.lanternTop + lantern.anchor * height;
            const progress = Math.max(0, Math.min(1, (viewport * 0.94 - center) / (viewport * 0.34)));
            const distance = Math.min(34, width * 0.069) * lantern.rate;
            lantern.element.style.setProperty("--lantern-scroll-y", `${((0.78 - progress) * distance).toFixed(2)}px`);
          }
        }
        if (offsets.some(({ moving }) => moving)) schedule();
      }

      function schedule() {
        if (!frame && active.size) frame = window.requestAnimationFrame(update);
      }

      function onScroll() {
        if (!idleTimer) invitation?.setAttribute("data-scroll-active", "");
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          invitation?.removeAttribute("data-scroll-active");
          idleTimer = 0;
        }, 150);
        schedule();
      }

      const reveal = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-revealed-on-scroll", "");
          reveal.unobserve(target);
        }
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.12 });

      const parallax = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const element = target as HTMLElement;
          if (isIntersecting) {
            active.set(element, {
              ornament: Number.parseFloat(element.style.getPropertyValue("--scroll-parallax")) || 0,
              foreground: Number.parseFloat(element.style.getPropertyValue("--foreground-parallax")) || 0,
              lanternTop: boundingClientRect.top,
            });
          } else {
            active.delete(element);
          }
        }
        schedule();
      });

      const visibility = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-lantern-visible", isIntersecting);
        }
      }, { threshold: 0.08 });

      invitation.setAttribute("data-scroll-motion", "");
      revealTargets.forEach((target) => {
        if (!target.hasAttribute("data-revealed-on-scroll")) reveal.observe(target);
      });
      artwork.forEach((element) => parallax.observe(element));
      lanterns.forEach(({ element }) => visibility.observe(element));
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });

      stopMotion = () => {
        invitation.removeAttribute("data-scroll-motion");
        invitation.removeAttribute("data-scroll-active");
        reveal.disconnect();
        parallax.disconnect();
        visibility.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", schedule);
        window.cancelAnimationFrame(frame);
        window.clearTimeout(idleTimer);
        artwork.forEach((element) => {
          element.style.removeProperty("--scroll-parallax");
          element.style.removeProperty("--foreground-parallax");
        });
        lanterns.forEach(({ element }) => {
          element.removeAttribute("data-lantern-visible");
          element.style.removeProperty("--lantern-scroll-y");
        });
      };
    }

    configureMotion();
    reducedMotion.addEventListener("change", configureMotion);
    return () => {
      stopMotion?.();
      reducedMotion.removeEventListener("change", configureMotion);
    };
  }, [root]);

  return null;
}
