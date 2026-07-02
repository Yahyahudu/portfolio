"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const minLoadTime = 1500;
    const loadStart = Date.now();
    let hideTimer: ReturnType<typeof setTimeout>;

    const hide = () => {
      setHidden(true);
      setTimeout(() => setRemoved(true), 700);
    };

    const onLoad = () => {
      const elapsed = Date.now() - loadStart;
      const remaining = Math.max(0, minLoadTime - elapsed);
      hideTimer = setTimeout(hide, remaining);
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad);
    }

    const fallback = setTimeout(hide, 4000);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(hideTimer);
      clearTimeout(fallback);
    };
  }, []);

  if (removed) return null;

  return (
    <div id="loading-screen" className={hidden ? "hidden" : ""}>
      <div className="flex flex-col items-center gap-5">
        <div className="loader-ring" />
        <p className="text-white/60 text-sm font-mono tracking-widest uppercase">
          Loading
        </p>
      </div>
    </div>
  );
}
