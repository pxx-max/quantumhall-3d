"use client";

import { useEffect, useState } from "react";

interface OptionalProfGLBResult {
  glbAvailable: boolean;
  glbUrl: string;
}

/**
 * Safely checks whether an optional custom avatar exists at `/models/professor.glb`
 * (mapped from `/public/models/professor.glb`). Defaults cleanly to `false` on SSR
 * or when absent so the procedural 3D professor always renders with zero errors.
 */
export function useOptionalProfGLB(
  url = "/models/professor.glb"
): OptionalProfGLBResult {
  const [glbAvailable, setGlbAvailable] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;

    async function checkAsset() {
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (!res.ok) return;
        const contentType = res.headers.get("content-type") ?? "";
        // Guard against SPA/Next HTML fallback pages
        if (contentType.includes("text/html")) return;
        if (!cancelled) {
          setGlbAvailable(true);
        }
      } catch {
        // Silently fall back to procedural professor
      }
    }

    void checkAsset();
    return () => {
      cancelled = true;
    };
  }, [url]);

  return { glbAvailable, glbUrl: url };
}
