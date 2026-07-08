"use client";

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Instance, Instances, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Signature moment #2 — the Living Battery Stack.
 * A BESS cabinet assembles as the section scrolls into view:
 * cells → modules → rack frame → busbar → PCS. On completion, one accent
 * pulse travels the busbar; after that the scene idles at zero GPU cost
 * (frameloop: demand — frames render only while progress or pulse changes).
 */

const MODULES = 5;
const CELLS_PER_MODULE = 8;
const MODULE_W = 3.0;
const MODULE_H = 0.62;
const MODULE_GAP = 0.18;
const CELL_W = 0.3;
const CELL_H = 0.46;
const CELL_D = 0.72;
const STACK_H = MODULES * (MODULE_H + MODULE_GAP) - MODULE_GAP;
const BUSBAR_X = MODULE_W / 2 + 0.28;

// deterministic scatter per cell index — same choreography on every visit
function scatter(i: number) {
  const a = Math.sin(i * 127.1) * 43758.5453;
  const b = Math.sin(i * 311.7) * 12543.853;
  const c = Math.sin(i * 74.3) * 33417.111;
  const f = (v: number) => (v - Math.floor(v)) * 2 - 1;
  return {
    pos: new THREE.Vector3(f(a) * 4.2, f(b) * 3.4 + 1.2, 2.2 + Math.abs(f(c)) * 3.2),
    rot: new THREE.Euler(f(b) * 1.4, f(c) * 1.8, f(a) * 1.1),
  };
}

const easeSettle = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3.4);
/** window [start, end] of global progress p mapped to local 0..1 */
const win = (p: number, start: number, end: number) =>
  Math.min(Math.max((p - start) / (end - start), 0), 1);

function moduleY(m: number) {
  return -STACK_H / 2 + MODULE_H / 2 + m * (MODULE_H + MODULE_GAP);
}

function cellSlot(m: number, c: number) {
  const x = -MODULE_W / 2 + CELL_W / 2 + 0.12 + c * ((MODULE_W - 0.24 - CELL_W) / (CELLS_PER_MODULE - 1));
  return new THREE.Vector3(x, moduleY(m) + 0.05, 0);
}

function Assembly({
  progressRef,
  onLive,
}: {
  progressRef: React.MutableRefObject<number>;
  onLive: () => void;
}) {
  const cellRefs = useRef<THREE.Object3D[]>([]);
  const shelfRefs = useRef<THREE.Object3D[]>([]);
  const tapRefs = useRef<THREE.Object3D[]>([]);
  const frameRef = useRef<THREE.Group>(null);
  const busbarRef = useRef<THREE.Mesh>(null);
  const pcsRef = useRef<THREE.Group>(null);
  const pulseLight = useRef<THREE.PointLight>(null);
  const live = useRef(false);
  const pulseStart = useRef<number | null>(null);
  const pulseDone = useRef(false);
  const invalidateRef = useRef<() => void>(() => {});
  const { invalidate } = useThree();
  invalidateRef.current = invalidate;

  const scatters = useMemo(
    () => Array.from({ length: MODULES * CELLS_PER_MODULE }, (_, i) => scatter(i)),
    []
  );

  // keep rendering while the pulse plays
  useEffect(() => {
    const id = setInterval(() => {
      if (pulseStart.current !== null && !pulseDone.current) invalidateRef.current();
    }, 16);
    return () => clearInterval(id);
  }, []);

  useFrame(({ clock }) => {
    const p = progressRef.current;
    if (!live.current) {
      live.current = true;
      onLive();
    }

    // 1) cells fly in, staggered by module then cell — p 0 → 0.55
    for (let m = 0; m < MODULES; m++) {
      for (let c = 0; c < CELLS_PER_MODULE; c++) {
        const i = m * CELLS_PER_MODULE + c;
        const obj = cellRefs.current[i];
        if (!obj) continue;
        const t0 = (i / (MODULES * CELLS_PER_MODULE)) * 0.38;
        const t = easeSettle(win(p, t0, t0 + 0.17));
        const s = scatters[i];
        const slot = cellSlot(m, c);
        obj.position.lerpVectors(s.pos, slot, t);
        obj.rotation.set(s.rot.x * (1 - t), s.rot.y * (1 - t), s.rot.z * (1 - t));
      }
    }

    // 2) shelves slide in from behind — p 0.42 → 0.68
    shelfRefs.current.forEach((shelf, m) => {
      if (!shelf) return;
      const t = easeSettle(win(p, 0.42 + m * 0.03, 0.6 + m * 0.03));
      shelf.position.z = -1.6 * (1 - t);
      shelf.scale.setScalar(t < 0.02 ? 0.001 : 1);
    });

    // 3) rack frame rises — p 0.6 → 0.8
    if (frameRef.current) {
      const t = easeSettle(win(p, 0.6, 0.8));
      frameRef.current.scale.y = Math.max(t, 0.001);
      frameRef.current.position.y = (-STACK_H / 2 - 0.25) * (1 - t);
    }

    // 4) busbar draws bottom→top, taps snap on — p 0.72 → 0.9
    if (busbarRef.current) {
      const t = easeSettle(win(p, 0.72, 0.88));
      busbarRef.current.scale.y = Math.max(t, 0.001);
      busbarRef.current.position.y = (-STACK_H / 2 - 0.3) + (t * (STACK_H + 0.3)) / 2;
    }
    tapRefs.current.forEach((tap, m) => {
      if (!tap) return;
      const t = easeSettle(win(p, 0.78 + m * 0.024, 0.84 + m * 0.024));
      tap.scale.x = Math.max(t, 0.001);
    });

    // 5) PCS block seats — p 0.86 → 1
    if (pcsRef.current) {
      const t = easeSettle(win(p, 0.86, 1));
      pcsRef.current.position.y = -STACK_H / 2 - 0.62 - (1 - t) * 0.9;
      const mat = (pcsRef.current.children[0] as THREE.Mesh)
        ?.material as THREE.MeshStandardMaterial;
      if (mat) mat.opacity = t;
    }

    // 6) completion pulse — once
    if (p >= 0.999 && pulseStart.current === null && !pulseDone.current) {
      pulseStart.current = clock.elapsedTime;
    }
    if (pulseStart.current !== null && pulseLight.current && busbarRef.current) {
      const t = (clock.elapsedTime - pulseStart.current) / 0.9;
      if (t >= 1) {
        pulseDone.current = true;
        pulseStart.current = null;
        pulseLight.current.intensity = 0;
        (busbarRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.75;
      } else {
        const y = -STACK_H / 2 + t * (STACK_H + 0.4);
        pulseLight.current.position.set(BUSBAR_X - 0.4, y, 0.8);
        pulseLight.current.intensity = 14 * Math.sin(Math.PI * t);
        (busbarRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity =
          0.75 + 1.6 * Math.sin(Math.PI * t);
      }
    }
  });

  const frameEdges = useMemo(() => {
    const g = new THREE.BoxGeometry(MODULE_W + 0.5, STACK_H + 0.5, CELL_D + 0.7);
    return new THREE.EdgesGeometry(g);
  }, []);
  const pcsEdges = useMemo(() => {
    const g = new THREE.BoxGeometry(MODULE_W + 0.1, 0.7, CELL_D + 0.3);
    return new THREE.EdgesGeometry(g);
  }, []);

  return (
    <>
      {/* cells */}
      <Instances limit={MODULES * CELLS_PER_MODULE}>
        <boxGeometry args={[CELL_W, CELL_H, CELL_D]} />
        <meshStandardMaterial color="#C4C8CE" metalness={0.7} roughness={0.3} envMapIntensity={1.45} />
        {Array.from({ length: MODULES * CELLS_PER_MODULE }, (_, i) => (
          <Instance
            key={i}
            ref={(el: THREE.Object3D) => {
              cellRefs.current[i] = el;
            }}
          />
        ))}
      </Instances>

      {/* module shelves */}
      {Array.from({ length: MODULES }, (_, m) => (
        <mesh
          key={m}
          ref={(el) => {
            if (el) shelfRefs.current[m] = el;
          }}
          position={[0, moduleY(m) - MODULE_H / 2 + 0.06, 0]}
        >
          <boxGeometry args={[MODULE_W + 0.2, 0.1, CELL_D + 0.3]} />
          <meshStandardMaterial color="#1A1C1F" metalness={0.6} roughness={0.5} />
        </mesh>
      ))}

      {/* rack frame */}
      <group ref={frameRef}>
        <lineSegments geometry={frameEdges}>
          <lineBasicMaterial color="#585D66" />
        </lineSegments>
      </group>

      {/* busbar + module taps */}
      <mesh ref={busbarRef} position={[BUSBAR_X, 0, 0]}>
        <boxGeometry args={[0.09, STACK_H + 0.3, 0.09]} />
        <meshStandardMaterial
          color="#FF4D00"
          emissive="#FF4D00"
          emissiveIntensity={0.75}
          metalness={0.4}
          roughness={0.35}
        />
      </mesh>
      {Array.from({ length: MODULES }, (_, m) => (
        <mesh
          key={m}
          ref={(el) => {
            if (el) tapRefs.current[m] = el;
          }}
          position={[MODULE_W / 2 + 0.14, moduleY(m) + 0.05, 0]}
        >
          <boxGeometry args={[0.28, 0.05, 0.05]} />
          <meshStandardMaterial color="#FF4D00" emissive="#FF4D00" emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* PCS block */}
      <group ref={pcsRef} position={[0, -STACK_H / 2 - 0.62, 0]}>
        <mesh>
          <boxGeometry args={[MODULE_W + 0.1, 0.7, CELL_D + 0.3]} />
          <meshStandardMaterial
            color="#17181B"
            metalness={0.7}
            roughness={0.4}
            transparent
            opacity={0}
          />
        </mesh>
        <lineSegments geometry={pcsEdges}>
          <lineBasicMaterial color="#585D66" />
        </lineSegments>
      </group>

      {/* pulse */}
      <pointLight ref={pulseLight} color="#FF4D00" intensity={0} distance={3.2} decay={2} />

      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 7, 8]} intensity={1.0} />
      <directionalLight position={[-6, 2, 4]} intensity={0.3} />
      <directionalLight position={[0, 1, 10]} intensity={0.45} />

      <Environment resolution={64}>
        <Lightformer intensity={1.4} position={[0, 4, 6]} scale={[10, 1.4, 1]} color="#E7E9EC" />
        <Lightformer intensity={0.6} position={[-7, 0, 3]} scale={[2, 8, 1]} color="#9BA0A8" />
        <Lightformer intensity={0.45} position={[7, -1, 4]} scale={[2, 9, 1]} color="#D9DCE0" />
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

export default function BatteryStackScene({
  onLive,
  onFail,
}: {
  onLive: () => void;
  onFail: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const invalidateFns = useRef<(() => void) | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: "top 92%",
      end: "center 42%",
      scrub: 0.6,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        invalidateFns.current?.();
      },
    });
    return () => st.kill();
  }, []);

  return (
    <div ref={wrapRef} className="aspect-[560/640] w-full">
      <SceneErrorBoundary onError={onFail}>
        <Canvas
          frameloop="demand"
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: [4.6, 1.9, 7.4], fov: 34 }}
          onCreated={(state) => {
            invalidateFns.current = () => state.invalidate();
            state.camera.lookAt(0, -0.2, 0);
          }}
          aria-hidden
        >
          <Assembly progressRef={progressRef} onLive={onLive} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
