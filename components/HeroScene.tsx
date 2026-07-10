"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Stars, Torus, Sphere } from "@react-three/drei";
import * as THREE from "three";

function FloatingShape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <Icosahedron ref={meshRef} args={[1.4, 1]}>
        <MeshDistortMaterial
          color="#7dd3fc"
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.85}
          wireframe={false}
        />
      </Icosahedron>
    </Float>
  );
}

function OrbitingRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.3;
      ref.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });
  return (
    <Torus ref={ref} args={[2.2, 0.02, 16, 100]}>
      <meshBasicMaterial color="#c084fc" transparent opacity={0.4} />
    </Torus>
  );
}

function OuterRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.15;
      ref.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });
  return (
    <Torus ref={ref} args={[3.0, 0.015, 16, 100]}>
      <meshBasicMaterial color="#7dd3fc" transparent opacity={0.2} />
    </Torus>
  );
}

function GlowSphere() {
  return (
    <Sphere args={[1.45, 32, 32]}>
      <meshBasicMaterial color="#7dd3fc" transparent opacity={0.04} />
    </Sphere>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#7dd3fc" />
      <pointLight position={[-5, -5, -5]} intensity={1} color="#c084fc" />
      <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />
      <FloatingShape />
      <OrbitingRing />
      <OuterRing />
      <GlowSphere />
    </Canvas>
  );
}
