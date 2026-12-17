"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

/* Illustrative threat map: dotted sphere, graticule, and animated
   "incoming" arcs from world cities that resolve at Islamabad. */

const R = 2;
const HOME: [number, number] = [33.68, 73.05]; // Islamabad

const SOURCES: [number, number][] = [
  [40.71, -74.0], [51.5, -0.12], [55.75, 37.62], [35.68, 139.69], [-23.55, -46.63],
  [1.35, 103.82], [52.52, 13.4], [37.77, -122.42], [-33.87, 151.21], [39.9, 116.4],
  [25.2, 55.27], [30.04, 31.24], [19.43, -99.13], [6.52, 3.38], [48.86, 2.35],
  [59.33, 18.07], [-26.2, 28.04], [43.65, -79.38], [28.61, 77.21], [37.57, 126.98],
];

function latLonToVec(lat: number, lon: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function DotSphere() {
  const geometry = useMemo(() => {
    const count = 2600;
    const pos = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const t = golden * i;
      pos[i * 3] = Math.cos(t) * rad * R;
      pos[i * 3 + 1] = y * R;
      pos[i * 3 + 2] = Math.sin(t) * rad * R;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial color="#2ee6b6" size={0.018} sizeAttenuation transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

function Graticule() {
  const lines = useMemo(() => {
    const out: THREE.Line[] = [];
    const mat = new THREE.LineBasicMaterial({ color: "#2ee6b6", transparent: true, opacity: 0.09 });
    for (let lat = -60; lat <= 60; lat += 30) {
      const pts: THREE.Vector3[] = [];
      for (let lon = -180; lon <= 180; lon += 4) pts.push(latLonToVec(lat, lon, R * 1.002));
      out.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }
    for (let lon = -180; lon < 180; lon += 30) {
      const pts: THREE.Vector3[] = [];
      for (let lat = -90; lat <= 90; lat += 4) pts.push(latLonToVec(lat, lon, R * 1.002));
      out.push(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
    }
    return out;
  }, []);
  return (
    <group>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
    </group>
  );
}

const SEGMENTS = 64;

function makeArc(from: [number, number]) {
  const a = latLonToVec(from[0], from[1]);
  const b = latLonToVec(HOME[0], HOME[1]);
  const dist = a.distanceTo(b);
  const mid = a.clone().add(b).normalize().multiplyScalar(R + dist * 0.42);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const pts = curve.getPoints(SEGMENTS);
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const colors = new Float32Array((SEGMENTS + 1) * 3);
  const c0 = new THREE.Color("#ff5d6c");
  const c1 = new THREE.Color("#ffb547");
  const c2 = new THREE.Color("#2ee6b6");
  for (let i = 0; i <= SEGMENTS; i++) {
    const t = i / SEGMENTS;
    const c = t < 0.5 ? c0.clone().lerp(c1, t * 2) : c1.clone().lerp(c2, (t - 0.5) * 2);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setDrawRange(0, 0);
  const mat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false });
  return { line: new THREE.Line(geo, mat), origin: a };
}

function Arcs() {
  const ARC_COUNT = 7;
  const arcs = useMemo(
    () =>
      Array.from({ length: ARC_COUNT }, (_, i) => ({
        ...makeArc(SOURCES[i % SOURCES.length]),
        offset: i * (3.2 / ARC_COUNT),
        src: i % SOURCES.length,
      })),
    [],
  );
  const markers = useRef<(THREE.Mesh | null)[]>([]);
  const nextSrc = useRef(ARC_COUNT);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    arcs.forEach((arc, i) => {
      const cycle = 3.2;
      const local = (t + arc.offset) % cycle;
      const prevLocal = (t - delta + arc.offset) % cycle;
      // On wrap, re-seed the arc from a new source city.
      if (local < prevLocal) {
        const src = nextSrc.current++ % SOURCES.length;
        const fresh = makeArc(SOURCES[src]);
        arc.line.geometry.dispose();
        arc.line.geometry = fresh.line.geometry;
        (fresh.line.material as THREE.Material).dispose();
        arc.origin = fresh.origin;
        const m = markers.current[i];
        if (m) m.position.copy(fresh.origin);
      }
      const draw = Math.min(local / 1.6, 1);
      const fade = local > 2.2 ? Math.max(1 - (local - 2.2) / 1.0, 0) : 1;
      arc.line.geometry.setDrawRange(0, Math.floor(draw * SEGMENTS) + 1);
      (arc.line.material as THREE.LineBasicMaterial).opacity = 0.95 * fade;
      const m = markers.current[i];
      if (m) {
        (m.material as THREE.MeshBasicMaterial).opacity = fade;
        m.scale.setScalar(0.8 + Math.sin(t * 6 + i) * 0.2);
      }
    });
  });

  return (
    <group>
      {arcs.map((arc, i) => (
        <group key={i}>
          <primitive object={arc.line} />
          <mesh
            ref={(el) => {
              markers.current[i] = el;
            }}
            position={arc.origin}
          >
            <sphereGeometry args={[0.025, 10, 10]} />
            <meshBasicMaterial color="#ffb547" transparent />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function HomeBeacon() {
  const ring = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const pos = useMemo(() => latLonToVec(HOME[0], HOME[1], R * 1.003), []);
  const quat = useMemo(
    () => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()),
    [pos],
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    [ring.current, ring2.current].forEach((r, i) => {
      if (!r) return;
      const p = ((t * 0.8 + i * 0.5) % 1 + 1) % 1;
      r.scale.setScalar(0.4 + p * 2.6);
      (r.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.8;
    });
  });

  return (
    <group position={pos} quaternion={quat}>
      <mesh>
        <circleGeometry args={[0.035, 24]} />
        <meshBasicMaterial color="#7cf2d4" />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.05, 0.062, 40]} />
        <meshBasicMaterial color="#2ee6b6" transparent side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={ring2}>
        <ringGeometry args={[0.05, 0.062, 40]} />
        <meshBasicMaterial color="#2ee6b6" transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Globe() {
  const group = useRef<THREE.Group>(null);
  return (
    <group ref={group} rotation={[0.32, -2.55, 0]}>
      {/* Depth-only occluder: hides far-side dots without drawing a visible sphere */}
      <mesh>
        <sphereGeometry args={[R * 0.985, 48, 48]} />
        <meshBasicMaterial colorWrite={false} />
      </mesh>
      <DotSphere />
      <Graticule />
      <Arcs />
      <HomeBeacon />
    </group>
  );
}

export default function ThreatGlobe() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={visible ? "always" : "never"}
        aria-label="Animated globe showing simulated attack traffic converging on Islamabad"
        role="img"
      >
        <Globe />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reduce}
          autoRotateSpeed={0.55}
          rotateSpeed={0.5}
          minPolarAngle={Math.PI * 0.3}
          maxPolarAngle={Math.PI * 0.7}
        />
      </Canvas>
    </div>
  );
}
