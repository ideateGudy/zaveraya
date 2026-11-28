"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * On pathname change: reset scroll and refresh ScrollTrigger.
 * Per DESIGN.md 6.3: NO transform or opacity on the page wrapper.
 */
export function RouteTransition() {
  const pathname = usePathname();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    // Reset scroll position
    window.scrollTo({ top: 0, behavior: "instant" });

    // Refresh ScrollTrigger if loaded
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      ScrollTrigger.refresh();
    });
  }, [pathname]);

  return null;
}
