import { useEffect, useRef, useState } from "react";

export function useInView<T extends HTMLElement = HTMLDivElement>(opts?: {
  threshold?: number;
  rootMargin?: string;
}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const threshold = opts?.threshold ?? 0.2;
  const rootMargin = opts?.rootMargin ?? "0px 0px -8% 0px";

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      setReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
        setReady(true);
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView, ready, shown: !ready || inView };
}
