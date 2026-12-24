"use client";

import ServiceImage from "../Common/ServiceImage";


import { useEffect, useRef, useState } from "react";
import "./ScrollAnimation.css";

const directionClass = {
  up: "scroll-animation--up",
  down: "scroll-animation--down",
  left: "scroll-animation--left",
  right: "scroll-animation--right",
};

function useScrollVisible({ once = true, rootMargin = "-10% 0px" } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return undefined;
    }

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setVisible(false);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, rootMargin]);

  return [ref, visible];
}

export function ScrollZoomText({
  children,
  className = "",
  delay = 0,
  as: Component = "div",
}) {
  const [ref, visible] = useScrollVisible();

  return (
    <Component
      ref={ref}
      className={`scroll-animation scroll-animation--zoom ${className}`.trim()}
      data-visible={visible ? "true" : "false"}
      style={{ "--scroll-animation-delay": `${delay}s` }}
    >
      {children}
    </Component>
  );
}

export function ScrollSlide({
  children,
  className = "",
  delay = 0,
  direction = "up",
  distance = 30,
}) {
  const [ref, visible] = useScrollVisible();

  return (
    <div
      ref={ref}
      className={`scroll-animation ${directionClass[direction] || directionClass.up} ${className}`.trim()}
      data-visible={visible ? "true" : "false"}
      style={{
        "--scroll-animation-delay": `${delay}s`,
        "--scroll-animation-distance": `${distance}px`,
      }}
    >
      {children}
    </div>
  );
}

export function ShutterImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  shutterColor = "#003048",
  delay = 0,
  width,
  height,
  loading = "lazy",
  decoding = "async",
  srcSet,
  sizes,
}) {
  const [ref, visible] = useScrollVisible({ rootMargin: "-8% 0px" });

  return (
    <div
      ref={ref}
      className={`scroll-animation__shutter ${className}`.trim()}
      data-visible={visible ? "true" : "false"}
      style={{ "--scroll-animation-delay": `${delay}s` }}
    >
      <ServiceImage
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        className={`scroll-animation__shutter-image ${imgClassName}`.trim()}
      />
      <span
        className="scroll-animation__shutter-panel"
        style={{ backgroundColor: shutterColor }}
        aria-hidden="true"
      />
    </div>
  );
}
export function ShutterVideo({
  src,
  poster,
  className = "",
  videoClassName = "",
  shutterColor = "#003048",
  delay = 0,
  width,
  height,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "metadata",
  lazyLoad = false,
}) {
  const [ref, visible] = useScrollVisible({ rootMargin: "-8% 0px" });
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(!lazyLoad);

  useEffect(() => {
    if (!lazyLoad || shouldLoad) return undefined;
    const element = ref.current;
    if (!element) return undefined;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px", threshold: 0 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [lazyLoad, shouldLoad, ref]);

  useEffect(() => {
    const video = videoRef.current;
    if (!lazyLoad || !shouldLoad || !autoPlay || !video) return undefined;

    const play = () => {
      // Muted autoplay can still be declined by browser or device policies.
      video.play()?.catch(() => {});
    };
    if (!("IntersectionObserver" in window)) {
      play();
      return () => video.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) play();
      else video.pause();
    }, { threshold: 0 });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [lazyLoad, shouldLoad, autoPlay]);

  return (
    <div
      ref={ref}
      className={`scroll-animation__shutter ${className}`.trim()}
      data-visible={visible ? "true" : "false"}
      style={{ "--scroll-animation-delay": `${delay}s` }}
    >
      <video
        ref={videoRef}
        src={!lazyLoad || shouldLoad ? src : undefined}
        poster={!lazyLoad || shouldLoad ? poster : undefined}
        width={width}
        height={height}
        autoPlay={!lazyLoad && autoPlay}
        muted={muted}
        loop={loop}
        playsInline={playsInline}
        preload={lazyLoad ? (shouldLoad ? "auto" : "none") : preload}
        className={`scroll-animation__shutter-image ${videoClassName}`.trim()}
      />

      <span
        className="scroll-animation__shutter-panel"
        style={{ backgroundColor: shutterColor }}
        aria-hidden="true"
      />
    </div>
  );
}
