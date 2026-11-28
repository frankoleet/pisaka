"use client";

import { useEffect, useRef } from "react";

export default function WorkProcessVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const updatePlayback = () => {
      if (reducedMotion.matches || document.hidden || !inView) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        // The poster remains visible if the browser blocks autoplay.
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }, { rootMargin: "120px 0px", threshold: 0.05 });

    observer.observe(video);
    reducedMotion.addEventListener("change", updatePlayback);
    document.addEventListener("visibilitychange", updatePlayback);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updatePlayback);
      document.removeEventListener("visibilitychange", updatePlayback);
      video.pause();
    };
  }, []);

  return (
    <div className="work-reel-media" role="img" aria-label="Видео процесса подготовки листов А4">
      <video
        ref={videoRef}
        width={1280}
        height={720}
        muted
        loop
        playsInline
        preload="none"
        poster="/works/writing-process-poster.webp"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/works/writing-process.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
