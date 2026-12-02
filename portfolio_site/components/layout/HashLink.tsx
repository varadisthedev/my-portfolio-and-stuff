"use client";

import type { ComponentProps, MouseEvent } from "react";

let cleanupActiveScroll: (() => void) | null = null;

function extractHashId(href: string): string | null {
  const hashIndex = href.indexOf("#");
  if (hashIndex === -1) return null;
  const path = href.slice(0, hashIndex);
  if (path && path !== "/" && path !== window.location.pathname) {
    return null;
  }
  const id = href.slice(hashIndex + 1);
  return id || null;
}

/**
 * Native anchor for in-page `#section` jumps. Avoids Next.js `<Link>` skipping
 * repeat clicks on the current hash, and re-syncs scroll position if sections
 * above the target (e.g. scroll-expanding ProjectCards) change document height
 * while the smooth scroll is in flight.
 */
export function HashLink({
  href = "#",
  onClick,
  ...props
}: ComponentProps<"a">) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const id = extractHashId(href);
    if (!id) return;

    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();

    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }

    const behavior: ScrollBehavior = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
      ? "auto"
      : "smooth";

    cleanupActiveScroll?.();

    const scrollToTarget = () => {
      target.scrollIntoView({ behavior, block: "start" });
    };

    scrollToTarget();

    // Collapsed cards in TopProjectsSection expand as the smooth scroll sweeps
    // past them, shifting lower targets like #contact downward mid-scroll.
    let rafId: number | null = null;
    const stop = () => {
      observer.disconnect();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.clearTimeout(timer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (cleanupActiveScroll === stop) cleanupActiveScroll = null;
    };

    const observer = new ResizeObserver(() => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(scrollToTarget);
    });
    observer.observe(document.body);

    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    const timer = window.setTimeout(stop, 1200);
    cleanupActiveScroll = stop;
  };

  return <a href={href} onClick={handleClick} {...props} />;
}

