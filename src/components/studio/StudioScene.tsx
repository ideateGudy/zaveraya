"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";
import type { StudioSelection } from "@/types";

interface StudioSceneProps {
  selection: StudioSelection;
  onContextLost: () => void;
  ariaLabel: string;
}

const PALETTE_COLORS: Record<
  string,
  { drape: string; accent: string; floor: string; floral: string }
> = {
  "emerald-ivory": {
    drape: "#0F3D2E",
    accent: "#C9A762",
    floor: "#121D18",
    floral: "#FAF6EE",
  },
  "gold-brass": {
    drape: "#EFE6D4",
    accent: "#B08D4F",
    floor: "#1E1A14",
    floral: "#FAF6EE",
  },
  "white-sage": {
    drape: "#E8ECE7",
    accent: "#6E8B74",
    floor: "#19221C",
    floral: "#FFFFFF",
  },
  "blush-rose": {
    drape: "#DFC3BF",
    accent: "#B08D4F",
    floor: "#211919",
    floral: "#F9ECEA",
  },
  "midnight-brass": {
    drape: "#0B1612",
    accent: "#C9A762",
    floor: "#06100C",
    floral: "#F3EDE0",
  },
};

const LIGHTING_PRESETS: Record<
  string,
  { color: string; intensity: number; ambient: number; glow: string }
> = {
  "warm-candlelight": {
    color: "#FFB86B",
    intensity: 28,
    ambient: 0.35,
    glow: "#FFCF86",
  },
  "golden-hour": {
    color: "#FFD285",
    intensity: 36,
    ambient: 0.55,
    glow: "#FFE2A8",
  },
  "crisp-evening": {
    color: "#F4F6FA",
    intensity: 34,
    ambient: 0.45,
    glow: "#E6ECF5",
  },
  "soft-daylight": {
    color: "#FFFDF7",
    intensity: 40,
    ambient: 0.85,
    glow: "#FFFFFF",
  },
};

const OCCASION_CAMERA: Record<string, [number, number, number]> = {
  weddings: [0, 3.2, 8.8],
  "corporate-launches": [1.8, 3.4, 9.2],
  "birthdays-private-dinners": [-1.4, 2.8, 8.0],
  "naming-graduations": [0.8, 3.0, 8.4],
  "funerals-memorials": [0, 3.0, 9.0],
};

function BallroomVolume({
  selection,
  isVisible,
}: {
  selection: StudioSelection;
  isVisible: boolean;
}) {
  const { invalidate, camera } = useThree();

  const drapeMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const accentMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const floorMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const floralMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const glowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const floralInstancedRef = useRef<THREE.InstancedMesh>(null);

  const floralGeo = useMemo(() => new THREE.IcosahedronGeometry(0.22, 0), []);
  const floralMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#FAF6EE", roughness: 0.6 }),
    []
  );

  // Dispose manually allocated Three resources on unmount
  useEffect(() => {
    return () => {
      floralGeo.dispose();
      floralMat.dispose();
    };
  }, [floralGeo, floralMat]);

  // Reposition instanced floral clusters whenever floralStyle or layout changes
  useEffect(() => {
    const mesh = floralInstancedRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const count = 24;

    for (let i = 0; i < count; i++) {
      const t = i / count;
      if (selection.floralStyle === "cascading") {
        // Overhead suspended canopy + trailing arch
        dummy.position.set(
          (i % 6 - 2.5) * 1.15,
          3.4 + Math.sin(i * 1.3) * 0.35,
          -2.2 + Math.floor(i / 6) * 0.9
        );
        dummy.scale.setScalar(1.0 + (i % 3) * 0.22);
      } else if (selection.floralStyle === "sculptural-minimal") {
        // Clean plinths flanking the stage
        const side = i % 2 === 0 ? -1 : 1;
        dummy.position.set(
          side * (2.6 + (i % 3) * 0.35),
          0.9 + Math.floor(i / 2) * 0.14,
          -3.2 + (i % 4) * 0.8
        );
        dummy.scale.setScalar(0.75);
      } else if (selection.floralStyle === "garden-wild") {
        // Organic meadow border across stage front & aisle
        dummy.position.set(
          Math.sin(t * Math.PI * 2) * 3.4,
          0.35 + (i % 4) * 0.22,
          -1.8 + Math.cos(t * Math.PI * 2) * 2.0
        );
        dummy.scale.setScalar(0.9 + (i % 4) * 0.18);
      } else {
        // Monochrome white: symmetrical stage & table runners
        dummy.position.set(
          ((i % 8) - 3.5) * 0.95,
          i < 16 ? 0.85 : 2.9,
          i < 16 ? 0.5 + Math.floor(i / 8) * 1.4 : -3.4
        );
        dummy.scale.setScalar(0.85);
      }
      dummy.rotation.set(i * 0.4, i * 0.7, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (isVisible) invalidate();
  }, [selection.floralStyle, selection.layout, invalidate, isVisible]);

  // GSAP tween on palette, lighting, and occasion changes
  useEffect(() => {
    const pal = PALETTE_COLORS[selection.palette] ?? PALETTE_COLORS["emerald-ivory"];
    const light =
      LIGHTING_PRESETS[selection.lightingMood] ?? LIGHTING_PRESETS["warm-candlelight"];
    const camTarget = OCCASION_CAMERA[selection.occasion] ?? OCCASION_CAMERA.weddings;

    const targetDrape = new THREE.Color(pal.drape);
    const targetAccent = new THREE.Color(pal.accent);
    const targetFloor = new THREE.Color(pal.floor);
    const targetFloral = new THREE.Color(
      selection.floralStyle === "monochrome-white" ? "#FFFFFF" : pal.floral
    );
    const targetLightColor = new THREE.Color(light.color);
    const targetGlow = new THREE.Color(light.glow);

    const tl = gsap.timeline({
      onUpdate: () => {
        if (isVisible) invalidate();
      },
    });

    if (drapeMatRef.current) {
      tl.to(drapeMatRef.current.color, {
        r: targetDrape.r,
        g: targetDrape.g,
        b: targetDrape.b,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }
    if (accentMatRef.current) {
      tl.to(accentMatRef.current.color, {
        r: targetAccent.r,
        g: targetAccent.g,
        b: targetAccent.b,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }
    if (floorMatRef.current) {
      tl.to(floorMatRef.current.color, {
        r: targetFloor.r,
        g: targetFloor.g,
        b: targetFloor.b,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }
    if (floralMatRef.current) {
      tl.to(floralMatRef.current.color, {
        r: targetFloral.r,
        g: targetFloral.g,
        b: targetFloral.b,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }
    if (glowMatRef.current) {
      tl.to(glowMatRef.current.emissive, {
        r: targetGlow.r,
        g: targetGlow.g,
        b: targetGlow.b,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }
    if (keyLightRef.current) {
      tl.to(keyLightRef.current.color, {
        r: targetLightColor.r,
        g: targetLightColor.g,
        b: targetLightColor.b,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
      tl.to(keyLightRef.current, {
        intensity: light.intensity,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }
    if (fillLightRef.current) {
      tl.to(fillLightRef.current.color, {
        r: targetLightColor.r,
        g: targetLightColor.g,
        b: targetLightColor.b,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }
    if (ambientRef.current) {
      tl.to(ambientRef.current, {
        intensity: light.ambient,
        duration: 0.45,
        ease: "power2.out",
      }, 0);
    }

    tl.to(
      camera.position,
      {
        x: camTarget[0],
        y: camTarget[1],
        z: camTarget[2],
        duration: 0.55,
        ease: "power2.out",
        onUpdate: () => camera.lookAt(0, 1.4, -1.5),
      },
      0
    );

    return () => {
      tl.kill();
    };
  }, [selection, camera, invalidate, isVisible]);

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.45} />
      <pointLight ref={keyLightRef} position={[0, 4.2, 1.2]} intensity={30} distance={22} />
      <pointLight ref={fillLightRef} position={[-3.8, 3.2, -2.5]} intensity={14} distance={18} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[18, 16]} />
        <meshStandardMaterial ref={floorMatRef} color="#121D18" roughness={0.35} metalness={0.15} />
      </mesh>

      {/* Back drapery wall */}
      <mesh position={[0, 2.8, -4.4]}>
        <planeGeometry args={[14, 5.6]} />
        <meshStandardMaterial ref={drapeMatRef} color="#0F3D2E" roughness={0.85} />
      </mesh>

      {/* Side drapery wings */}
      <mesh position={[-5.8, 2.8, -1.2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 5.6]} />
        <meshStandardMaterial color="#0A271D" roughness={0.9} />
      </mesh>
      <mesh position={[5.8, 2.8, -1.2]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8, 5.6]} />
        <meshStandardMaterial color="#0A271D" roughness={0.9} />
      </mesh>

      {/* Architectural brass arches */}
      {[-2.4, 0, 2.4].map((x) => (
        <group key={x} position={[x, 0, -3.8]}>
          <mesh position={[0, 2.4, 0]}>
            <torusGeometry args={[1.05, 0.06, 8, 24, Math.PI]} />
            <meshStandardMaterial ref={x === 0 ? accentMatRef : undefined} color="#C9A762" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[-1.05, 1.2, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 2.4, 10]} />
            <meshStandardMaterial color="#C9A762" metalness={0.7} roughness={0.25} />
          </mesh>
          <mesh position={[1.05, 1.2, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 2.4, 10]} />
            <meshStandardMaterial color="#C9A762" metalness={0.7} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Overhead chandelier glow */}
      <mesh position={[0, 4.1, -0.8]}>
        <cylinderGeometry args={[1.4, 1.6, 0.08, 24, 1, true]} />
        <meshStandardMaterial
          ref={glowMatRef}
          color="#C9A762"
          emissive="#FFCF86"
          emissiveIntensity={1.2}
          roughness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Focal stage */}
      <mesh position={[0, 0.2, -3.2]}>
        <boxGeometry args={[5.4, 0.4, 2.0]} />
        <meshStandardMaterial color="#1A2822" roughness={0.5} />
      </mesh>

      {/* Layout-dependent seating / table geometry + fake contact shadow */}
      {selection.layout === "long-banquet" ? (
        <group position={[0, 0, 0.8]}>
          {[-1.7, 1.7].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[1.5, 4.4]} />
                <meshBasicMaterial color="#030806" transparent opacity={0.45} />
              </mesh>
              <mesh position={[0, 0.65, 0]}>
                <boxGeometry args={[1.05, 0.08, 4.0]} />
                <meshStandardMaterial color="#FAF6EE" roughness={0.75} />
              </mesh>
            </group>
          ))}
        </group>
      ) : selection.layout === "round-tables" ? (
        <group position={[0, 0, 0.8]}>
          {[
            [-2.2, -0.8],
            [2.2, -0.8],
            [-2.2, 1.8],
            [2.2, 1.8],
          ].map(([x, z], idx) => (
            <group key={idx} position={[x, 0, z]}>
              <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1.05, 20]} />
                <meshBasicMaterial color="#030806" transparent opacity={0.45} />
              </mesh>
              <mesh position={[0, 0.65, 0]}>
                <cylinderGeometry args={[0.85, 0.85, 0.08, 20]} />
                <meshStandardMaterial color="#FAF6EE" roughness={0.75} />
              </mesh>
            </group>
          ))}
        </group>
      ) : selection.layout === "lounge-stage" ? (
        <group position={[0, 0, 1.0]}>
          {[-2.1, 2.1].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 0.3, 0]}>
                <boxGeometry args={[1.8, 0.45, 0.9]} />
                <meshStandardMaterial color="#E5D9C3" roughness={0.85} />
              </mesh>
              <mesh position={[0, 0.28, 1.1]}>
                <cylinderGeometry args={[0.48, 0.48, 0.06, 18]} />
                <meshStandardMaterial color="#C9A762" metalness={0.6} roughness={0.3} />
              </mesh>
            </group>
          ))}
        </group>
      ) : (
        /* ceremony-aisle */
        <group position={[0, 0, 0.8]}>
          <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.3, 5.2]} />
            <meshStandardMaterial color="#F3EDE0" roughness={0.5} />
          </mesh>
          {[-1.5, 1.5].map((x) =>
            [-1.2, 0.2, 1.6].map((z) => (
              <mesh key={`${x}-${z}`} position={[x, 0.28, z]}>
                <boxGeometry args={[1.3, 0.42, 0.55]} />
                <meshStandardMaterial color="#DDD5C3" roughness={0.8} />
              </mesh>
            ))
          )}
        </group>
      )}

      {/* Instanced low-poly floral clusters */}
      <instancedMesh
        ref={floralInstancedRef}
        args={[floralGeo, floralMat, 24]}
      >
        <meshStandardMaterial ref={floralMatRef} color="#FAF6EE" roughness={0.65} />
      </instancedMesh>
    </>
  );
}

export function StudioScene({
  selection,
  onContextLost,
  ariaLabel,
}: StudioSceneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label={ariaLabel}
      className="w-full h-full touch-pan-y"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop="demand"
        shadows={false}
        camera={{ position: [0, 3.2, 8.8], fov: 42, near: 0.1, far: 50 }}
        gl={{ antialias: true, powerPreference: "default" }}
        style={{ touchAction: "pan-y" }}
        onCreated={({ gl, camera }) => {
          camera.lookAt(0, 1.4, -1.5);
          const canvas = gl.domElement;
          const handleLost = (e: Event) => {
            e.preventDefault();
            onContextLost();
          };
          canvas.addEventListener("webglcontextlost", handleLost, false);
        }}
      >
        <color attach="background" args={["#06120D"]} />
        <BallroomVolume selection={selection} isVisible={isVisible} />
      </Canvas>
    </div>
  );
}
