import React, { useRef, useMemo } from 'react';
import { useFrame } from "@react-three/fiber";
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { fadeOnBeforeCompile } from "../utils/fadeMaterial";

const generatePlanetTexture = (color1, color2) => {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext('2d');

  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, color1);
  gradient.addColorStop(1, color2);

  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);

  return canvas;
};

export function Exoplanet({ sceneOpacity, color1, color2, ...props }) {
  const materialRef = useRef();
  
  const texture = useMemo(() => {
    const textureCanvas = generatePlanetTexture(color1, color2);
    return new THREE.CanvasTexture(textureCanvas);
  }, [color1, color2]);

  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.opacity = sceneOpacity.current;
    }
  });

  return (
    <group {...props}>
      <Sphere args={[1, 32, 32]}>
        <meshPhysicalMaterial
          ref={materialRef}
          map={texture}
          onBeforeCompile={fadeOnBeforeCompile}
          envMapIntensity={5}
          transparent = {1}
          // opacity={1}
        />
      </Sphere>
    </group>
  );
}