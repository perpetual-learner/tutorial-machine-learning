"use client";

import {
  Component,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, Environment, Lightformer, Text3D } from "@react-three/drei";
import * as THREE from "three";

/**
 * Signature moment #1 — hero kinetic type.
 * Extruded machined-aluminum letterforms drop and seat like a relay closing,
 * one specular sweep crosses the faces, then the frameloop stops: zero
 * ongoing GPU cost. Mounted only on fine-pointer, motion-allowed viewports.
 */

const FONT_URL = "/fonts/archivo-600.typeface.json";
const DROP_MS = 680;
const STAGGER_MS = 150;
const SWEEP_MS = 1100;
const SWEEP_DELAY = 220; // after last line seats

/** heavy relay close: fast commit, damped micro-overshoot at the end */
function relaySeat(t: number): number {
  if (t >= 1) return 1;
  if (t < 0.72) {
    const p = t / 0.72;
    return 0.96 * (1 - Math.pow(1 - p, 3.2));
  }
  const p = (t - 0.72) / 0.28;
  return 0.96 + 0.04 * (1 - Math.exp(-5 * p) * Math.cos(9 * p));
}

function Lines({
  lines,
  fitFraction,
  onLive,
  onDone,
}: {
  lines: readonly string[];
  fitFraction: number;
  onLive: () => void;
  onDone: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const lineRefs = useRef<(THREE.Group | null)[]>([]);
  const sweepRef = useRef<THREE.DirectionalLight>(null);
  const start = useRef<number | null>(null);
  const done = useRef(false);
  const { viewport } = useThree();

  const [metrics, setMetrics] = useState<{
    scale: number;
    lineHeight: number;
    widths: number[];
  } | null>(null);

  // Re-measure when the canvas resizes or the DOM fit target changes.
  useLayoutEffect(() => {
    setMetrics(null);
    start.current = null;
  }, [lines, viewport.width, fitFraction]);

  // Measure real glyph bounds once geometry actually exists (suspense-safe:
  // retry every frame until every line yields a finite, non-zero width),
  // then scale the block to match the DOM headline's rendered width.
  const measure = (): boolean => {
    const widths: number[] = [];
    for (const g of lineRefs.current) {
      if (!g) return false;
      const box = new THREE.Box3().setFromObject(g);
      const w = box.max.x - box.min.x;
      if (!Number.isFinite(w) || w < 0.01) return false;
      widths.push(w);
    }
    if (widths.length !== lines.length) return false;
    const maxW = Math.max(...widths);
    const scale = (viewport.width * fitFraction) / maxW;
    // pitch matched empirically to the DOM h1's 1.02 leading (typeface.json
    // units run ~1.39 world units per em at size 1, so 1.02em ≈ 1.53)
    setMetrics({ scale, lineHeight: 1.53, widths });
    onLive(); // geometry measurable — the canvas can take over from the DOM h1
    return true;
  };

  useFrame(({ clock, invalidate }) => {
    if (!metrics) {
      measure();
      invalidate();
      return;
    }
    if (done.current) return;
    if (start.current === null) start.current = clock.elapsedTime;
    const elapsed = (clock.elapsedTime - start.current) * 1000;

    let allSeated = true;
    lineRefs.current.forEach((g, i) => {
      if (!g) return;
      const t = Math.min(Math.max((elapsed - i * STAGGER_MS) / DROP_MS, 0), 1);
      const p = relaySeat(t);
      if (t < 1) allSeated = false;
      const finalY = -i * metrics.lineHeight;
      g.position.y = finalY + (1 - p) * 2.6;
      g.rotation.x = (1 - p) * -0.38;
      g.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) {
          const m = mesh.material as THREE.MeshStandardMaterial;
          m.opacity = Math.min(p * 1.6, 1);
        }
      });
    });

    // specular sweep after the last relay closes
    const lastSeat = (lines.length - 1) * STAGGER_MS + DROP_MS + SWEEP_DELAY;
    if (allSeated && sweepRef.current) {
      const s = Math.min(Math.max((elapsed - lastSeat) / SWEEP_MS, 0), 1);
      const x = -14 + 28 * s;
      sweepRef.current.position.set(x, 4, 6);
      sweepRef.current.intensity = 3.2 * Math.sin(Math.PI * s);
      if (s >= 1 && !done.current) {
        done.current = true;
        sweepRef.current.intensity = 0;
        onDone();
      }
    }
    invalidate();
  });

  return (
    <>
      <group
        ref={groupRef}
        scale={metrics ? metrics.scale : 1}
        rotation={[0.05, -0.045, 0]}
        position={[
          0,
          metrics
            ? ((lines.length - 1) * metrics.lineHeight * metrics.scale) / 2
            : 0,
          0,
        ]}
        visible={!!metrics}
      >
        {lines.map((line, i) => (
          <group
            key={line}
            ref={(el) => {
              lineRefs.current[i] = el;
            }}
            position={[0, -i * (metrics?.lineHeight ?? 1.32), 0]}
          >
            <Center disableY disableZ>
              <Text3D
                font={FONT_URL}
                size={1}
                height={0.16}
                bevelEnabled
                bevelThickness={0.03}
                bevelSize={0.02}
                bevelSegments={1}
                curveSegments={10}
              >
                {line}
                <meshStandardMaterial
                  color="#D6D9DE"
                  metalness={0.8}
                  roughness={0.27}
                  envMapIntensity={1.55}
                  transparent
                  opacity={0}
                />
              </Text3D>
            </Center>
          </group>
        ))}
      </group>

      <ambientLight intensity={0.45} />
      <directionalLight position={[-3, 6, 9]} intensity={1.25} />
      <directionalLight position={[6, -2, 6]} intensity={0.35} />
      <directionalLight ref={sweepRef} position={[-14, 4, 6]} intensity={0} />

      {/* offline-safe studio reflections — no HDR fetch */}
      <Environment resolution={64}>
        {/* wide soft top dome — the main aluminum sheen */}
        <Lightformer
          intensity={2.4}
          position={[0, 5, 4]}
          rotation={[-Math.PI / 3, 0, 0]}
          scale={[24, 8, 1]}
          color="#F2F3F5"
        />
        <Lightformer
          intensity={0.9}
          position={[-8, 0, 4]}
          scale={[3, 12, 1]}
          color="#AEB3BA"
        />
        <Lightformer
          intensity={0.7}
          position={[8, 1, 3]}
          scale={[2.5, 12, 1]}
          color="#E4E6EA"
        />
        {/* low fill so bevel undersides don't die to black */}
        <Lightformer
          intensity={0.4}
          position={[0, -5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={[20, 6, 1]}
          color="#7E838C"
        />
      </Environment>
    </>
  );
}

class SceneErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function KineticType({
  lines,
  fitFraction,
  onReady,
  onSettled,
  onFail,
}: {
  lines: readonly string[];
  fitFraction: number;
  onReady: () => void;
  onSettled: () => void;
  onFail: () => void;
}) {
  const [frameloop, setFrameloop] = useState<"always" | "demand">("always");

  return (
    <SceneErrorBoundary onError={onFail}>
      <Canvas
        frameloop={frameloop}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 11], fov: 32 }}
        aria-hidden
        className="!absolute !inset-0"
      >
        <Lines
          lines={lines}
          fitFraction={fitFraction}
          onLive={onReady}
          onDone={() => {
            setFrameloop("demand");
            onSettled();
          }}
        />
      </Canvas>
    </SceneErrorBoundary>
  );
}
