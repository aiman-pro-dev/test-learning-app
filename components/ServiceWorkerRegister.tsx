"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    const run = async () => {
      // `next dev` breaks when any SW intercepts fetches (HMR, RSC, /_next). Only enable PWA in production.
      if (process.env.NODE_ENV !== "production") {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
        return;
      }

      try {
        await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });
      } catch {
        // ignore
      }
    };

    void run();
  }, []);

  return null;
}
