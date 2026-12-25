"use client";

import { useEffect, useRef, useState } from "react";

interface UseInViewOptions extends IntersectionObserverInit {
  /** Trigger once and disconnect observer */
  once?: boolean;
  /** Root margin for intersection */
  rootMargin?: string;
}

/**
 * Hook to detect when an element enters the viewport
 * @param options - IntersectionObserver options
 * @returns [ref, isInView] - ref to attach to element, and boolean indicating if in view
 */
export function useInView(options: UseInViewOptions = {}) {
  const { once = true, rootMargin = "0px", ...observerOptions } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) {
            observer.unobserve(element);
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      { rootMargin, ...observerOptions }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [once, rootMargin, observerOptions]);

  return [ref, isInView] as const;
}