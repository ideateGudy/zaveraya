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
  onProjectionDetected?: (mode: "180" | "360") => void;
}

function PanoramaSphere({
  src,
  lon,
  lat,
  fov,
  onProjectionDetected,
}: {
  src: string;
  lon: number;
  lat: number;
  fov: number;
  onProjectionDetected?: (mode: "180" | "360") => void;
}) {
  const get = useThree((s) => s.get);
  const invalidate = useThree((s) => s.invalidate);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [isEquirectangular, setIsEquirectangular] = useState(false);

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
        // Never mirror/tile a single photo: 2:1+ assets map to a full 360° sphere,
        // while standard photos map to a curved 180° front panorama arc.
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        const aspect = tex.image ? tex.image.width / tex.image.height : 1.33;
        const equirectangular = aspect >= 1.8;
        tex.needsUpdate = true;
        loadedTex = tex;
        setIsEquirectangular(equirectangular);
        onProjectionDetected?.(equirectangular ? "360" : "180");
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
  }, [src, invalidate, onProjectionDetected]);

  useEffect(() => {
    const cam = get().camera as THREE.PerspectiveCamera;
    cam.fov = fov;
    cam.updateProjectionMatrix();

    const clampedLon = isEquirectangular
      ? lon
      : Math.max(-55, Math.min(55, lon));
    const clampedLat = isEquirectangular
      ? Math.max(-85, Math.min(85, lat))
      : Math.max(-28, Math.min(28, lat));

    const phi = THREE.MathUtils.degToRad(90 - clampedLat);
    const theta = THREE.MathUtils.degToRad(clampedLon);
    const x = 10 * Math.sin(phi) * Math.cos(theta);
    const y = 10 * Math.cos(phi);
    const z = 10 * Math.sin(phi) * Math.sin(theta);

    cam.lookAt(x, y, z);
    invalidate();
  }, [get, lon, lat, fov, isEquirectangular, invalidate]);

  return (
    <mesh key={isEquirectangular ? "360" : "180"} scale={[-1, 1, 1]}>
      {isEquirectangular ? (
        <sphereGeometry args={[12, 64, 40]} />
      ) : (
        <sphereGeometry
          args={[12, 48, 32, -Math.PI / 2, Math.PI, Math.PI * 0.2, Math.PI * 0.6]}
        />
      )}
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
  onProjectionDetected,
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
        <PanoramaSphere
          src={src}
          lon={lon}
          lat={lat}
          fov={fov}
          onProjectionDetected={onProjectionDetected}
        />
      </Canvas>
    </div>
  );
}
