"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, Float } from "@react-three/drei";
import * as THREE from "three";

/* ═══════════════════════════════════════════════════════════
   3D SCENE — Wireframe Icosahedron + Floating Particles
   ═══════════════════════════════════════════════════════════ */

function FloatingIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshStandardMaterial
          color="#915eff"
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial
          color="#5eead4"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>
    </Float>
  );
}

function Particles({ count = 80 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
  }

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.02;
      points.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#5eead4"
        size={0.03}
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  );
}

/* ═══════════════════════════════════════════════════════════
   ROTATING TEXT — Specializations
   ═══════════════════════════════════════════════════════════ */

const specializations = [
  "SOC Operations",
  "Security Automation",
  "Digital Forensics",
];

function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % specializations.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[40px] sm:h-[48px] lg:h-[56px] overflow-hidden">
      <motion.div
        key={index}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -40, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <span
          className="font-black text-transparent bg-clip-text lg:text-[48px] sm:text-[36px] text-[28px] leading-tight"
          style={{
            backgroundImage: "linear-gradient(90deg, #5eead4, #915eff)",
          }}
        >
          {specializations[index]}
        </span>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HERO SECTION — Balanced Layout with 3D Globe
   ═══════════════════════════════════════════════════════════ */

export default function Hero() {
  return (
    <section
      id="about"
      className="relative w-full min-h-screen mx-auto overflow-hidden bg-hero-bg flex items-center"
      style={{ paddingTop: '120px' }}
    >
      {/* 3D Globe Canvas in Background */}
      <div className="absolute inset-0 w-full h-full flex justify-center items-center z-0 pointer-events-none">
        <div className="w-full h-full max-w-[900px] max-h-[900px] flex justify-center items-center pointer-events-auto cursor-grab active:cursor-grabbing">
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [20, 3, 5], fov: 25 }}
            gl={{ preserveDrawingBuffer: true }}
            style={{ width: "100%", height: "100%" }}
          >
            <Suspense fallback={null}>
              <ambientLight intensity={0.3} />
              <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
              <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#915eff" />
              <pointLight position={[0, 0, 0]} intensity={0.5} color="#5eead4" />
              <OrbitControls
                enableZoom={false}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
                autoRotate
                autoRotateSpeed={1.5}
              />
              <FloatingIcosahedron />
              <Particles />
            </Suspense>
            <Preload all />
          </Canvas>
        </div>
      </div>

      {/* Container: Left Aligned Text Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-16 md:px-24 lg:px-32 flex flex-col justify-center items-start w-full relative z-10 h-full pb-20">
        
        {/* Accent Line + Text Content (Left Aligned) */}
        <div className="flex flex-row items-start gap-5 w-full max-w-4xl">
          {/* Accent Line */}
          <div className="flex flex-col justify-center items-center mt-5">
            <div className="w-5 h-5 rounded-full bg-violet" />
            <div className="w-1 sm:h-80 h-40 violet-gradient" />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-2">
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-accent font-light sm:text-[20px] text-[16px] lg:text-[24px] tracking-[2px]"
            >
              Hello! I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-black text-white lg:text-[72px] sm:text-[54px] xs:text-[44px] text-[36px] lg:leading-[88px] mt-2"
            >
              ABDUR{" "}
              <span className="text-violet">REHMAN</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-4"
            >
              <p className="text-secondary font-light lg:text-[20px] sm:text-[18px] text-[14px] tracking-wide mb-3">
                Cybersecurity Specialist &amp; SOC Operations Engineer
              </p>
              <RotatingText />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-secondary font-light text-[14px] sm:text-[16px] mt-6 max-w-[520px] leading-[30px] opacity-80"
            >
              8th-semester BS Cybersecurity student at FAST-NUCES (Expected June 2026).
              Specializing in SOC operations, security automation, and digital forensics.
            </motion.p>

            {/* Premium CTA Buttons Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="mt-8 flex flex-wrap items-center gap-4 relative z-30"
            >
              <a
                href="#contact"
                className="custom-cta-button shadow-lg"
              >
                <span>Get In Touch</span>
                <span className="text-[16px]">→</span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/abdur-rehman-profile"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl flex items-center justify-center border border-[#0077b5]/30 hover:border-[#0077b5]/60 bg-[#0077b5]/5 hover:bg-[#0077b5]/15 transition-all duration-300 hover:scale-105"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5 fill-current text-[#00a0dc]"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/abdurrehmanprivate"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 hover:border-white/30 bg-black hover:bg-white/5 transition-all duration-300 hover:scale-105"
                title="GitHub"
                aria-label="GitHub"
              >
                <svg
                  className="w-5 h-5 fill-current text-white"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator — absolute bottom */}
      <div className="absolute xs:bottom-10 bottom-8 w-full flex justify-center items-center z-10">
        <a href="#experience" aria-label="Scroll to experience section">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-accent mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
}