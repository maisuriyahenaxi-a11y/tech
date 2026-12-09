"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function InnovationCoreMesh({ activeId }: { activeId: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const agentNodes = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      pts.push([Math.cos(a) * 1.65, Math.sin(a * 2) * 0.45, Math.sin(a) * 1.65]);
    }
    return pts;
  }, []);

  const particles = useMemo(() => {
    const count = 120;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = i * 0.45;
      const r = 1.4 + (i % 6) * 0.25;
      arr[i * 3] = Math.cos(angle) * r;
      arr[i * 3 + 1] = ((i % 9) - 4) * 0.32;
      arr[i * 3 + 2] = Math.sin(angle) * r;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.2,
        0.05
      );
    }
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.4;
    if (ringBRef.current) ringBRef.current.rotation.x -= delta * 0.35;
    if (particlesRef.current) particlesRef.current.rotation.y -= delta * 0.08;
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.2} rotationIntensity={0.3} floatIntensity={0.35}>
        {/* Morphing Geometric Core per Active Pillar */}
        <mesh>
          {activeId === "ai" && <icosahedronGeometry args={[0.88, 1]} />}
          {activeId === "agentic" && <octahedronGeometry args={[0.92, 0]} />}
          {activeId === "makers-lab" && <dodecahedronGeometry args={[0.88, 0]} />}
          {activeId === "mobility" && <torusKnotGeometry args={[0.58, 0.2, 100, 16]} />}
          {activeId === "5g" && <torusGeometry args={[0.78, 0.24, 20, 64]} />}
          <meshPhysicalMaterial
            color="#E31837"
            emissive="#A80F2B"
            emissiveIntensity={0.45}
            roughness={0.18}
            metalness={0.68}
            clearcoat={1}
          />
        </mesh>

        {/* Precision Outer Wireframe Lattice */}
        <mesh scale={1.26}>
          <icosahedronGeometry args={[0.95, 0]} />
          <meshBasicMaterial color="#FFFFFF" wireframe transparent opacity={0.18} />
        </mesh>
      </Float>

      {/* Dual Gyroscopic Energy Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2.8, 0.3, 0]}>
        <torusGeometry args={[1.45, 0.018, 12, 96]} />
        <meshBasicMaterial color="#E31837" transparent opacity={0.8} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 3, 0.6, 0]}>
        <torusGeometry args={[1.85, 0.012, 12, 96]} />
        <meshBasicMaterial color="#C7CBD1" transparent opacity={0.35} />
      </mesh>

      {/* Connected Agent / Edge Nodes */}
      {agentNodes.map((pos, i) => (
        <group key={i}>
          <mesh position={pos}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#E31837" : "#FFFFFF"}
              emissive={i % 2 === 0 ? "#E31837" : "#C7CBD1"}
              emissiveIntensity={0.6}
            />
          </mesh>
          <Line
            points={[[0, 0, 0], pos]}
            color={i % 2 === 0 ? "#E31837" : "#C7CBD1"}
            lineWidth={1}
            transparent
            opacity={0.35}
          />
        </group>
      ))}

      {/* Floating Data Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#FF6B81" size={0.045} transparent opacity={0.65} sizeAttenuation />
      </points>
    </group>
  );
}

export function InnovationScene3D({ activeId }: { activeId: string }) {
  return (
    <div className="relative w-full h-[320px] sm:h-[380px] cursor-grab active:cursor-grabbing select-none">
      <Canvas
        camera={{ position: [0, 0.4, 4.9], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#ffffff" />
        <pointLight position={[0, 2, 2.5]} intensity={2.2} color="#E31837" />
        <InnovationCoreMesh activeId={activeId} />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.65} enableDamping />
      </Canvas>
    </div>
  );
}
