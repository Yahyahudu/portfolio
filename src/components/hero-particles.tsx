"use client";

import { useCallback, useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, ISourceOptions } from "@tsparticles/engine";

function InnerParticles() {
  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      fpsLimit: 60,
      particles: {
        number: {
          value: 40,
          density: { enable: true, width: 800, height: 800 },
        },
        color: { value: ["#6366f1", "#3b82f6", "#06b6d4"] },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.05, max: 0.25 },
          animation: { enable: true, speed: 0.5, sync: false },
        },
        size: {
          value: { min: 1, max: 4 },
        },
        links: {
          enable: true,
          distance: 150,
          color: "#6366f1",
          opacity: 0.08,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.4,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "bounce" },
        },
      },
      interactivity: {
        detectsOn: "window",
        events: {
          onHover: { enable: true, mode: "grab" },
        },
        modes: {
          grab: { distance: 180, links: { opacity: 0.2 } },
        },
      },
      detectRetina: true,
    }),
    []
  );

  return (
    <Particles
      id="hero-particles"
      options={options}
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
}

export function HeroParticles() {
  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <ParticlesProvider init={init}>
      <InnerParticles />
    </ParticlesProvider>
  );
}
