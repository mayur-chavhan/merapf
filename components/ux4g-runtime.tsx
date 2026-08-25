"use client";

import { useEffect } from "react";

/**
 * Boots the UX4G event-delegation runtime once on mount. Side-effect only —
 * renders nothing. CSS comes from the purged stylesheet linked in layout.tsx
 * (public/vendor/ux4g.purged.css), not the vendor package's own styles.css
 * (7.8MB, unpurged) — see .scratch/009-ux4g-integration-spike.md.
 */
export function Ux4gRuntime() {
  useEffect(() => {
    let cancelled = false;
    import("ux4g-web-components/runtime").then(({ initRuntime }) => {
      if (!cancelled) initRuntime();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
