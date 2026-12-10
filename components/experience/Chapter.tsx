"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const getReduced = () => window.matchMedia(REDUCED_QUERY).matches;
const getReducedServer = () => false;

type IdleWindow = Window & {
  requestIdleCallback?: (
    cb: () => void,
    opts?: { timeout: number }
  ) => number;
};

interface ChapterProps {
  /**
   * Extensionless base path for the looping background film. Two sources are
   * emitted: `${film}.webm` (AV1) and `${film}-slim.mp4` (H.264 fallback).
   */
  film: string;
  /** Poster image shown before playback and for reduced-motion users. */
  poster: string;
  /** Scrim gradient — "center" darkens edges, "left"/"right" darken one side for copy. */
  scrim?: "center" | "left" | "right";
  /** Above-the-fold hero: mounts immediately, loads film bytes only after idle. */
  eager?: boolean;
  /** Show the poster photo only: no film, no zoom. Steadier on phones. */
  still?: boolean;
  /** Extra class on the section. */
  className?: string;
  id?: string;
  children: ReactNode;
}

/**
 * Full-viewport cinematic chapter: a muted looping film with a poster
 * fallback, a gradient scrim for copy contrast, a slow settle-zoom on entry,
 * and a static poster for prefers-reduced-motion users.
 *
 * Loading is deliberately lazy in two stages, because four full-viewport
 * films on one page is otherwise ~11 MB and four live video decoders:
 *   1. The <video> element only exists in the DOM within half a viewport of
 *      the section (off-screen chapters render a lazy poster <img> instead).
 *      Unmounting hard-releases the decoder and its buffered bytes.
 *   2. While mounted, playback is gated on actual visibility, plus a pause
 *      when the tab goes to the background.
 * The hero mounts immediately so its poster paints as the LCP element, but
 * its film bytes wait for idle so they don't compete with HTML/CSS/JS.
 */
export default function Chapter({
  film,
  poster,
  scrim = "center",
  eager = false,
  still = false,
  className,
  id,
  children,
}: ChapterProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);
  const eagerReadyRef = useRef(!eager);
  const [mounted, setMounted] = useState(eager);
  const prefersReduced = useSyncExternalStore(
    subscribeReduced,
    getReduced,
    getReducedServer
  );
  const reduced = still || prefersReduced;

  // Stage 1: mount / unmount the <video> element itself.
  useEffect(() => {
    if (reduced || eager) return;
    const section = sectionRef.current;
    if (!section) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setMounted(entry.isIntersecting);
      },
      { rootMargin: "50% 0px 50% 0px", threshold: 0 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, [reduced, eager]);

  // Stage 2: play / pause on real visibility while mounted.
  useEffect(() => {
    if (reduced || !mounted) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inViewRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.15;
          if (inViewRef.current && !document.hidden && eagerReadyRef.current) {
            video.play().catch(() => {});
            section.classList.add("is-playing");
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.15 }
    );
    io.observe(section);

    const onVisibility = () => {
      if (document.hidden) video.pause();
      else if (inViewRef.current && eagerReadyRef.current) {
        video.play().catch(() => {});
        section.classList.add("is-playing");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced, mounted]);

  // Release the decoder and buffered bytes when the element goes away.
  useEffect(() => {
    if (!mounted || reduced) return;
    const video = videoRef.current;
    if (!video) return;
    return () => {
      try {
        video.pause();
        while (video.firstChild) video.removeChild(video.firstChild);
        video.removeAttribute("src");
        video.load();
      } catch {
        /* element already torn down */
      }
    };
  }, [mounted, reduced]);

  // Hero only: poster paints first, film bytes fetch once the main thread is idle.
  useEffect(() => {
    if (!eager || reduced) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!video) return;

    const start = () => {
      eagerReadyRef.current = true;
      video.preload = "auto";
      video.load();
      if (inViewRef.current && !document.hidden) {
        video.play().catch(() => {});
        section?.classList.add("is-playing");
      }
    };

    const w = window as IdleWindow;
    if (w.requestIdleCallback) {
      const handle = w.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback?.(handle);
    }
    const timer = window.setTimeout(start, 800);
    return () => window.clearTimeout(timer);
  }, [eager, reduced]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`xp-chapter${still ? " xp-still" : ""} xp-scrim-${scrim}${className ? ` ${className}` : ""}`}
    >
      <div className="xp-film" aria-hidden="true">
        {reduced ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="" />
        ) : mounted ? (
          <video
            muted
            loop
            playsInline
            /* Hero waits for idle (see effect above). Others: mounting IS the gate. */
            preload={eager ? "none" : "auto"}
            poster={poster}
            ref={videoRef}
          >
            <source
              src={`${film}.webm`}
              type="video/webm"
            />
            <source src={`${film}-slim.mp4`} type="video/mp4" />
          </video>
        ) : (
          /* Off-screen placeholder so fast scrolling never hits a black hole.
             Raw <img> on purpose: this is a video-poster twin, already sized by
             object-fit: cover, and <video poster> needs the same plain URL. */
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="" loading="lazy" decoding="async" />
        )}
      </div>
      <div className="xp-scrim" />
      <div className="xp-content wrap">{children}</div>
    </section>
  );
}
