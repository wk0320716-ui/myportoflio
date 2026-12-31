"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function AnimatedSphere() {
  const sphere = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (sphere.current) {
      sphere.current.rotation.x += delta * 0.18;
      sphere.current.rotation.y += delta * 0.3;
      sphere.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }
  });

  return (
    <mesh ref={sphere} scale={1.5}>
    <sphereGeometry args={[1, 32, 32]} />
    <meshBasicMaterial color="hotpink" wireframe />
  </mesh>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-3d">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[3, 3, 4]} intensity={3} color="#60a5fa" />
        <pointLight position={[-3, -2, 2]} intensity={2} color="#c084fc" />
        <AnimatedSphere />
      </Canvas>
    </div>
  );
}