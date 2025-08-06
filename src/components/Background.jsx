import { Environment, Sphere } from '@react-three/drei';
import { useFrame } from "@react-three/fiber";
import { LayerMaterial, Gradient } from 'lamina';
import { useRef } from "react";

import * as THREE from 'three';

export const Background = ({ backgroundColors }) => {
    const start = 0.2;
    const end = -0.5;
  
    const gradientRef = useRef();
    const gradientEnvRef = useRef();
  
    useFrame(() => {
      gradientRef.current.colorA = new THREE.Color(
        backgroundColors.current.colorA
      );
      gradientRef.current.colorB = new THREE.Color(
        backgroundColors.current.colorB
      );
      gradientEnvRef.current.colorA = new THREE.Color(
        backgroundColors.current.colorA
      );
      gradientEnvRef.current.colorB = new THREE.Color(
        backgroundColors.current.colorB
      );
    });
  
    return (
      <>
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 10]} 
          intensity={2} 
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        <Sphere scale={[500, 500, 500]} rotation-y={Math.PI / 2}>
          <LayerMaterial color={"#ffffff"} side={THREE.BackSide}>
            <Gradient ref={gradientRef} axes={"y"} start={start} end={end} />
          </LayerMaterial>
        </Sphere>
        <Environment resolution={256} frames={Infinity}>
          <Sphere
            scale={[100, 100, 100]}
            rotation-y={Math.PI / 2}
            rotation-x={Math.PI}
          >
            <LayerMaterial color={"#ffffff"} side={THREE.BackSide}>
              <Gradient ref={gradientEnvRef} axes={"y"} start={start} end={end} />
            </LayerMaterial>
          </Sphere>
        </Environment>
      </>
    );
  };