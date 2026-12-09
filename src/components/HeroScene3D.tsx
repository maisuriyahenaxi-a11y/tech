"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function ScrollCameraRig({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  useFrame((state) => {
    const s = scrollProgress.current;
    const targetZ = 6.5 - s * 1.1;
    const targetY = 0.55 + s * 0.65;
    const nextZ = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.06);
    const nextY = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.06);
    state.camera.position.set(state.camera.position.x, nextY, nextZ);
  });

  return null;
}

function TechMahindraLozengeCore({ pulseCount }: { pulseCount: number }) {
  const coreGroupRef = useRef<THREE.Group>(null);
  const ringInnerRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const energyArcRef = useRef<THREE.Mesh>(null);
  const localPulseRef = useRef<{ seenCount: number; active: boolean; startTime: number }>({
    seenCount: 0,
    active: false,
    startTime: 0,
  });

  // Sculpted 3D Metallic Geometric Lozenge inspired by Tech Mahindra's 2025 Rise lozenge
  const lozengeGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    // Dynamic slanted lozenge silhouette matching the official brand mark
    shape.moveTo(-0.78, -0.44);
    shape.lineTo(0.42, -0.18);
    shape.lineTo(0.78, 0.44);
    shape.lineTo(-0.42, 0.18);
    shape.closePath();

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      steps: 2,
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 5,
    };

    const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geom.center();
    return geom;
  }, []);

  // Secondary glass-shell lozenge framing the metallic core
  const glassFrameGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.02, -0.58);
    shape.lineTo(0.55, -0.24);
    shape.lineTo(1.02, 0.58);
    shape.lineTo(-0.55, 0.24);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      steps: 1,
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    geom.center();
    return geom;
  }, []);

  // Interconnected Global Technology Network Nodes + Abstract Cloud/AI Clusters
  const networkRings = useMemo(() => {
    const rings = [
      { radius: 1.82, count: 12, tiltX: 0.48, tiltZ: -0.28, color: "#E31837" },
      { radius: 2.52, count: 18, tiltX: -0.42, tiltZ: 0.44, color: "#151515" },
    ];

    return rings.map((ring, rIdx) => {
      const nodes: { pos: [number, number, number]; size: number; isAccent: boolean }[] = [];
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2;
        const x = Math.cos(angle) * ring.radius;
        const z = Math.sin(angle) * ring.radius;
        const y = Math.sin(angle * 2 + rIdx) * 0.18;
        nodes.push({
          pos: [x, y, z],
          size: i % 3 === 0 ? 0.088 : 0.052,
          isAccent: i % 3 === 0,
        });
      }
      return { ...ring, nodes };
    });
  }, []);

  // Floating Digital Particle Field
  const particlePositions = useMemo(() => {
    const count = 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.9 + (i % 5) * 0.28;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.72;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (coreGroupRef.current) {
      // Smooth cursor-based parallax + gentle continuous rotation
      const targetRotY = state.pointer.x * 0.36;
      const targetRotX = -state.pointer.y * 0.22;
      coreGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.y,
        targetRotY + t * 0.16,
        0.05
      );
      coreGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        coreGroupRef.current.rotation.x,
        targetRotX,
        0.05
      );
    }

    if (ringInnerRef.current) ringInnerRef.current.rotation.y += delta * 0.25;
    if (ringOuterRef.current) ringOuterRef.current.rotation.y -= delta * 0.16;
    if (particlesRef.current) particlesRef.current.rotation.y += delta * 0.06;
    if (energyArcRef.current) energyArcRef.current.rotation.z -= delta * 0.55;

    // Click pulse wave
    if (pulseCount > localPulseRef.current.seenCount) {
      localPulseRef.current = { seenCount: pulseCount, active: true, startTime: t };
    }

    if (pulseRingRef.current) {
      if (localPulseRef.current.active) {
        const elapsed = t - localPulseRef.current.startTime;
        const duration = 1.3;
        if (elapsed < duration) {
          const p = elapsed / duration;
          const s = 0.8 + p * 3.5;
          pulseRingRef.current.scale.set(s, s, s);
          const mat = pulseRingRef.current.material as THREE.MeshBasicMaterial;
          mat.opacity = (1 - p) * 0.75;
          pulseRingRef.current.visible = true;
        } else {
          localPulseRef.current.active = false;
          pulseRingRef.current.visible = false;
        }
      } else {
        pulseRingRef.current.visible = false;
      }
    }
  });

  const ringRefs = [ringInnerRef, ringOuterRef];

  return (
    <group ref={coreGroupRef}>
      <Float speed={2.1} rotationIntensity={0.22} floatIntensity={0.35}>
        {/* Primary Metallic Mahindra Red Lozenge */}
        <mesh geometry={lozengeGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#E31837"
            emissive="#A80F2B"
            emissiveIntensity={0.28}
            roughness={0.16}
            metalness={0.62}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.95}
          />
        </mesh>

        {/* Frosted Metallic-Glass Outer Lozenge Halo */}
        <mesh geometry={glassFrameGeometry} rotation={[0.04, 0.08, 0]}>
          <meshPhysicalMaterial
            color="#C7CBD1"
            roughness={0.12}
            metalness={0.4}
            transparent
            opacity={0.24}
            clearcoat={1}
          />
        </mesh>

        {/* Deep Red Illuminated Energy Ring Flowing Around Core */}
        <mesh ref={energyArcRef} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[1.32, 0.022, 16, 120]} />
          <meshBasicMaterial color="#E31837" transparent opacity={0.85} />
        </mesh>

        {/* Geometric AI Wireframe Lattice */}
        <mesh rotation={[0.3, 0.45, 0.2]}>
          <icosahedronGeometry args={[1.18, 0]} />
          <meshStandardMaterial color="#353535" wireframe transparent opacity={0.16} />
        </mesh>
      </Float>

      {/* Pulse Shockwave Ring */}
      <mesh ref={pulseRingRef} rotation={[Math.PI / 2, 0, 0]} visible={false}>
        <ringGeometry args={[0.9, 1.04, 64]} />
        <meshBasicMaterial color="#E31837" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>

      {/* Interconnected Global Network Rings & Cloud/AI Nodes */}
      {networkRings.map((ring, idx) => {
        const linePoints = ring.nodes.map((n) => n.pos);
        linePoints.push(ring.nodes[0].pos);

        return (
          <group key={idx} ref={ringRefs[idx]} rotation={[ring.tiltX, 0, ring.tiltZ]}>
            <Line
              points={linePoints}
              color={ring.color}
              lineWidth={1.1}
              transparent
              opacity={idx === 0 ? 0.34 : 0.2}
            />

            {ring.nodes.map((node, nIdx) => (
              <mesh key={nIdx} position={node.pos}>
                {node.isAccent ? (
                  <octahedronGeometry args={[node.size * 1.15, 0]} />
                ) : (
                  <sphereGeometry args={[node.size, 16, 16]} />
                )}
                <meshPhysicalMaterial
                  color={node.isAccent ? "#E31837" : "#353535"}
                  emissive={node.isAccent ? "#E31837" : "#000000"}
                  emissiveIntensity={node.isAccent ? 0.35 : 0}
                  roughness={0.2}
                  metalness={0.55}
                  clearcoat={0.9}
                />
              </mesh>
            ))}

            {/* Telemetry Filaments Connecting Nodes to Core */}
            {ring.nodes
              .filter((_, i) => i % 3 === 0)
              .map((node, fIdx) => (
                <Line
                  key={`fil-${fIdx}`}
                  points={[[0, 0, 0], node.pos]}
                  color="#E31837"
                  lineWidth={0.75}
                  transparent
                  opacity={0.18}
                />
              ))}
          </group>
        );
      })}

      {/* Floating Digital Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial color="#E31837" size={0.045} transparent opacity={0.55} sizeAttenuation />
      </points>
    </group>
  );
}

export function HeroScene3D() {
  const scrollProgressRef = useRef(0);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / 680));
      scrollProgressRef.current = progress;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const triggerPulse = () => {
    setPulseCount((c) => c + 1);
  };

  return (
    <div
      onClick={triggerPulse}
      title="Drag to rotate 3D lozenge • Click to pulse energy wave"
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] cursor-grab active:cursor-grabbing select-none"
    >
      <Canvas
        camera={{ position: [0, 0.55, 6.5], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ScrollCameraRig scrollProgress={scrollProgressRef} />

        {/* Dynamic Studio & Red Ambient Lighting */}
        <ambientLight intensity={1.1} />
        <directionalLight position={[6, 8, 6]} intensity={2.0} color="#ffffff" />
        <directionalLight position={[-6, -3, 4]} intensity={0.9} color="#C7CBD1" />
        <pointLight position={[0, 1.8, 2.8]} intensity={1.8} color="#E31837" distance={10} />
        <pointLight position={[0, -2.5, -2.5]} intensity={1.1} color="#A80F2B" distance={8} />

        <TechMahindraLozengeCore pulseCount={pulseCount} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.65}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>

      {/* Interactive 3D Hint */}
      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md border border-[#151515]/10 px-3.5 py-1.5 text-[11px] font-semibold text-[#353535] shadow-sm whitespace-nowrap">
        <span className="h-2 w-2 rounded-full bg-[#E31837] animate-pulse" />
        <span>Drag to rotate • Click to pulse{pulseCount > 0 ? ` (${pulseCount})` : ""}</span>
      </div>
    </div>
  );
}
