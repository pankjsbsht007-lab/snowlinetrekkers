import { useEffect, useRef, useState } from "react";

/**
 * Only sets the <img> src once the element is near the viewport, instead
 * of relying on the browser's native `loading="lazy"` (which can still
 * prefetch well ahead of scroll on some browsers). Keeps bandwidth down
 * for image-heavy pages like the gallery.
 */
export default function LazyImage({ src, alt = "", className = "", onClick }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" } // start loading a bit before it's on-screen
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-blue-50 ${className}`}>
      {inView && (
        <img
          src={src}
          alt={alt}
          decoding="async"
          onClick={onClick}
          onLoad={() => setLoaded(true)}
          className={`w-full h-auto object-cover transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}