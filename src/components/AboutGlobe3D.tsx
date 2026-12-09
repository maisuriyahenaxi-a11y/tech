"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { GLOBAL_NETWORK_REGIONS } from "@/data/enterpriseData";

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function createArcPoints(start: THREE.Vector3, end: THREE.Vector3, segments = 32): [number, number, number][] {
  const points: [number, number, number][] = [];
  const mid = start.clone().add(end).multiplyScalar(0.5);
  const dist = start.distanceTo(end);
  mid.normalize().multiplyScalar(1.55 + dist * 0.28);

  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  for (let i = 0; i <= segments; i++) {
    const p = curve.getPoint(i / segments);
    points.push([p.x, p.y, p.z]);
  }
  return points;
}

function GlobeNetworkScene({ activeRegionId }: { activeRegionId: string }) {
  const globeRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const { nodes, arcs } = useMemo(() => {
    const r = 1.52;
    const mapped = GLOBAL_NETWORK_REGIONS.map((region) => ({
      ...region,
      vec: latLonToVec3(region.lat, region.lon, r),
    }));

    const connections: {
      id: string;
      from: string;
      to: string;
      points: [number, number, number][];
    }[] = [];

    // Connect North America hub to every other global market + Europe-APAC bridge
    const na = mapped[0];
    for (let i = 1; i < mapped.length; i++) {
      connections.push({
        id: `${na.id}-${mapped[i].id}`,
        from: na.id,
        to: mapped[i].id,
        points: createArcPoints(na.vec, mapped[i].vec),
      });
    }
    // Europe <-> Asia Pacific & Middle East links
    connections.push({
      id: "eu-apac",
      from: mapped[1].id,
      to: mapped[2].id,
      points: createArcPoints(mapped[1].vec, mapped[2].vec),
    });
    connections.push({
      id: "eu-mea",
      from: mapped[1].id,
      to: mapped[3].id,
      points: createArcPoints(mapped[1].vec, mapped[3].vec),
    });
    connections.push({
      id: "mea-apac",
      from: mapped[3].id,
      to: mapped[2].id,
      points: createArcPoints(mapped[3].vec, mapped[2].vec),
    });

    return { nodes: mapped, arcs: connections };
  }, []);

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(state.clock.getElapsedTime() * 3.2) * 0.25;
      pulseRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group ref={globeRef} rotation={[0.25, -0.8, 0]}>
      {/* Dark Charcoal Precision Globe Core */}
      <mesh>
        <sphereGeometry args={[1.48, 36, 36]} />
        <meshStandardMaterial
          color="#151515"
          roughness={0.55}
          metalness={0.35}
        />
      </mesh>

      {/* Subtle Latitude/Longitude Architectural Wireframe */}
      <mesh>
        <sphereGeometry args={[1.5, 24, 18]} />
        <meshBasicMaterial color="#C7CBD1" wireframe transparent opacity={0.14} />
      </mesh>

      {/* Outer Equatorial Orbital Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.95, 0.008, 12, 96]} />
        <meshBasicMaterial color="#E31837" transparent opacity={0.35} />
      </mesh>

      {/* Global Connection Arcs */}
      {arcs.map((arc) => {
        const isHighlighted = arc.from === activeRegionId || arc.to === activeRegionId;
        return (
          <Line
            key={arc.id}
            points={arc.points}
            color={isHighlighted ? "#E31837" : "#C7CBD1"}
            lineWidth={isHighlighted ? 2.1 : 1}
            transparent
            opacity={isHighlighted ? 0.95 : 0.35}
          />
        );
      })}

      {/* Regional Hub Nodes */}
      {nodes.map((node) => {
        const isActive = node.id === activeRegionId;
        return (
          <group key={node.id} position={[node.vec.x, node.vec.y, node.vec.z]}>
            <mesh>
              <sphereGeometry args={[isActive ? 0.085 : 0.055, 16, 16]} />
              <meshStandardMaterial
                color={isActive ? "#E31837" : "#FFFFFF"}
                emissive={isActive ? "#E31837" : "#C7CBD1"}
                emissiveIntensity={isActive ? 0.9 : 0.25}
              />
            </mesh>
            {isActive && (
              <mesh ref={pulseRef}>
                <sphereGeometry args={[0.13, 16, 16]} />
                <meshBasicMaterial color="#E31837" transparent opacity={0.32} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function AboutGlobe3D({ activeRegionId }: { activeRegionId: string }) {
  return (
    <div className="relative w-full h-[290px] sm:h-[330px] cursor-grab active:cursor-grabbing select-none">
      <Canvas
        camera={{ position: [0, 0.4, 4.35], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[5, 6, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, -2, 4]} intensity={1.2} color="#E31837" />
        <GlobeNetworkScene activeRegionId={activeRegionId} />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.6} enableDamping />
      </Canvas>
    </div>
  );
}
