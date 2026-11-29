"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface WalkthroughPanorama3DProps {
  src: string;
  lon: number;
  lat: number;
  fov: number;
  autoOrbit: boolean;
  isDragging: boolean;
  ariaLabel: string;
  onContextLost: () => void;
}

function PanoramaSphere({
  src,
  lon,
  lat,
  fov,
  autoOrbit,
  isDragging,
}: {
  src: string;
  lon: number;
  lat: number;
  fov: number;
  autoOrbit: boolean;
  isDragging: boolean;
}) {
  const get = useThree((s) => s.get);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  const currentLonRef = useRef(lon);
  const currentLatRef = useRef(lat);
  const currentFovRef = useRef(fov);
  const orbitOffsetRef = useRef(0);
  const prevTargetLonRef = useRef(lon);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    let loadedTex: THREE.Texture | null = null;

    loader.load(
      src,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.needsUpdate = true;
        loadedTex = tex;
        setTexture(tex);
      },
      undefined,
      () => {
        // Ignore load errors cleanly; background remains dark
      }
    );

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, [src]);

  useFrame((_, delta) => {
    // If user reset view (lon jumped back to 0 while lat=0), clear orbit offset
    if (lon === 0 && prevTargetLonRef.current !== 0) {
      orbitOffsetRef.current = 0;
    }
    prevTargetLonRef.current = lon;

    if (autoOrbit && !isDragging) {
      orbitOffsetRef.current += delta * 6;
    }

    const targetLon = lon + orbitOffsetRef.current;
    const targetLat = Math.max(-85, Math.min(85, lat));
    const damp = 1 - Math.exp(-10 * Math.min(delta, 0.1));

    currentLonRef.current += (targetLon - currentLonRef.current) * damp;
    currentLatRef.current += (targetLat - currentLatRef.current) * damp;
    currentFovRef.current += (fov - currentFovRef.current) * damp;

    const cam = get().camera as THREE.PerspectiveCamera;
    if (Math.abs(cam.fov - currentFovRef.current) > 0.01) {
      cam.fov = currentFovRef.current;
      cam.updateProjectionMatrix();
    }

    const phi = THREE.MathUtils.degToRad(90 - currentLatRef.current);
    const theta = THREE.MathUtils.degToRad(currentLonRef.current);
    const x = 10 * Math.sin(phi) * Math.cos(theta);
    const y = 10 * Math.cos(phi);
    const z = 10 * Math.sin(phi) * Math.sin(theta);

    cam.lookAt(x, y, z);
  });

  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[12, 64, 40]} />
      <meshBasicMaterial
        map={texture}
        color={texture ? "#ffffff" : "#0D1F18"}
        side={THREE.BackSide}
      />
    </mesh>
  );
}

export function WalkthroughPanorama3D({
  src,
  lon,
  lat,
  fov,
  autoOrbit,
  isDragging,
  ariaLabel,
  onContextLost,
}: WalkthroughPanorama3DProps) {
  return (
    <div role="img" aria-label={ariaLabel} className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop="always"
        shadows={false}
        camera={{ position: [0, 0, 0.01], fov, near: 0.1, far: 30 }}
        onCreated={({ gl }) => {
          const handleLost = (e: Event) => {
            e.preventDefault();
            onContextLost();
          };
          gl.domElement.addEventListener("webglcontextlost", handleLost, false);
        }}
      >
        <color attach="background" args={["#06120D"]} />
        <PanoramaSphere
          src={src}
          lon={lon}
          lat={lat}
          fov={fov}
          autoOrbit={autoOrbit}
          isDragging={isDragging}
        />
      </Canvas>
    </div>
  );
}
