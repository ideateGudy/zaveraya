"use client";

import { useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface WalkthroughPanorama3DProps {
  src: string;
  lon: number;
  lat: number;
  fov: number;
  ariaLabel: string;
  onContextLost: () => void;
}

function PanoramaSphere({
  src,
  lon,
  lat,
  fov,
}: {
  src: string;
  lon: number;
  lat: number;
  fov: number;
}) {
  const get = useThree((s) => s.get);
  const invalidate = useThree((s) => s.invalidate);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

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
        // Tile horizontally with mirrored wrap so standard 4:3 room photos form a seamless 360° perimeter
        tex.wrapS = THREE.MirroredRepeatWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        const aspect = tex.image ? tex.image.width / tex.image.height : 2;
        if (aspect < 1.8) {
          tex.repeat.set(3, 1);
        }
        tex.needsUpdate = true;
        loadedTex = tex;
        setTexture(tex);
        invalidate();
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
  }, [src, invalidate]);

  useEffect(() => {
    const cam = get().camera as THREE.PerspectiveCamera;
    cam.fov = fov;
    cam.updateProjectionMatrix();

    const phi = THREE.MathUtils.degToRad(90 - lat);
    const theta = THREE.MathUtils.degToRad(lon);
    const x = 10 * Math.sin(phi) * Math.cos(theta);
    const y = 10 * Math.cos(phi);
    const z = 10 * Math.sin(phi) * Math.sin(theta);

    cam.lookAt(x, y, z);
    invalidate();
  }, [get, lon, lat, fov, invalidate]);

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
  ariaLabel,
  onContextLost,
}: WalkthroughPanorama3DProps) {
  return (
    <div role="img" aria-label={ariaLabel} className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop="demand"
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
        <PanoramaSphere src={src} lon={lon} lat={lat} fov={fov} />
      </Canvas>
    </div>
  );
}
