"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import StackDiagram from "./StackDiagram";

// Flagship 3D scene — loaded only when this section approaches the viewport
// on a motion-allowed, ≥768px, fine-pointer device. Everyone else gets the
// engineering elevation drawing, which is a designed artifact, not a stub.
const BatteryStackScene = dynamic(() => import("./BatteryStackScene"), {
  ssr: false,
});

export default function StackViewport() {
  const ref = useRef<HTMLDivElement>(null);
  const [mount3D, setMount3D] = useState(false);
  const [sceneLive, setSceneLive] = useState(false);

  useEffect(() => {
    const eligible =
      window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
      window.matchMedia("(min-width: 768px)").matches &&
      window.matchMedia("(pointer: fine)").matches;
    if (!eligible || !ref.current) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMount3D(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" } // start fetching the chunk one screen early
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px]">
      <div
        className={`transition-opacity duration-scene ease-settle ${
          sceneLive ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden={sceneLive}
      >
        <StackDiagram className="w-full" />
      </div>

      {mount3D && (
        <div
          className={`absolute inset-0 transition-opacity duration-scene ease-settle ${
            sceneLive ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden
        >
          <BatteryStackScene
            onLive={() => setSceneLive(true)}
            onFail={() => {
              setSceneLive(false);
              setMount3D(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
