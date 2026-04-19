"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Points, PointMaterial, Html } from "@react-three/drei";
import * as THREE from "three";

const R = 2; // Radius of our globe

// Helper to convert lat/long to 3D sphere coordinates
function getPos(lat: number, lon: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return [
    -(R * Math.sin(phi) * Math.cos(theta)),
    R * Math.cos(phi),
    R * Math.sin(phi) * Math.sin(theta)
  ];
}

const CITIES = [
  { name: "New York", pos: getPos(40.7128, -74.0060) },
  { name: "London", pos: getPos(51.5074, -0.1278) },
  { name: "Tokyo", pos: getPos(35.6762, 139.6503) },
  { name: "Sydney", pos: getPos(-33.8688, 151.2093) },
  { name: "Rio", pos: getPos(-22.9068, -43.1729) },
  { name: "Mumbai", pos: getPos(19.0760, 72.8777) },
  { name: "Cairo", pos: getPos(30.0444, 31.2357) },
  { name: "Paris", pos: getPos(48.8566, 2.3522) },
  { name: "New Delhi", pos: getPos(28.6139, 77.2090) },
  { name: "Moscow", pos: getPos(55.7558, 37.6173) },
  { name: "Nairobi", pos: getPos(-1.2921, 36.8219) },
  { name: "Beijing", pos: getPos(39.9042, 116.4074) },
  { name: "Los Angeles", pos: getPos(34.0522, -118.2437) },
];

function BridgeOfLight({ startCoords, endCoords }: { startCoords: [number, number, number], endCoords: [number, number, number] }) {
  const curve = useMemo(() => {
    const start = new THREE.Vector3(...startCoords).normalize().multiplyScalar(2);
    const end = new THREE.Vector3(...endCoords).normalize().multiplyScalar(2);
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.75).normalize().multiplyScalar(3.5);
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [startCoords, endCoords]);

  const points = useMemo(() => curve.getPoints(50), [curve]);
  
  return (
    <line>
      <bufferGeometry attach="geometry">
        <bufferAttribute
          attach="attributes-position"
          count={points.length}
          args={[new Float32Array(points.flatMap(p => [p.x, p.y, p.z])), 3]}
        />
      </bufferGeometry>
      <lineBasicMaterial attach="material" color="#D4AF37" transparent opacity={0.4} linewidth={2} />
    </line>
  );
}

function ResonanceGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  
  useFrame(() => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002;
    }
  });

  // Connection Bridges between cities
  const connections = [
    { start: CITIES[0].pos, end: CITIES[1].pos }, // NY to London
    { start: CITIES[1].pos, end: CITIES[2].pos }, // London to Tokyo
    { start: CITIES[2].pos, end: CITIES[3].pos }, // Tokyo to Sydney
    { start: CITIES[4].pos, end: CITIES[0].pos }, // Rio to NY
    { start: CITIES[5].pos, end: CITIES[6].pos }, // Mumbai to Cairo
    { start: CITIES[6].pos, end: CITIES[7].pos }, // Cairo to Paris
    { start: CITIES[7].pos, end: CITIES[1].pos }, // Paris to London
    { start: CITIES[8].pos, end: CITIES[9].pos }, // New Delhi to Moscow
    { start: CITIES[9].pos, end: CITIES[7].pos }, // Moscow to Paris
    { start: CITIES[10].pos, end: CITIES[6].pos }, // Nairobi to Cairo
    { start: CITIES[11].pos, end: CITIES[2].pos }, // Beijing to Tokyo
    { start: CITIES[12].pos, end: CITIES[0].pos }, // LA to NY
  ];

  return (
    <group ref={globeRef}>
      {/* The Core Globe */}
      <Sphere args={[2, 64, 64]}>
        <meshStandardMaterial 
          color="#0A110D" 
          emissive="#56A38D" 
          emissiveIntensity={0.2} 
          wireframe
          transparent
          opacity={0.3}
        />
      </Sphere>

      {/* Atmospheric Glow */}
      <Sphere args={[2.1, 64, 64]}>
        <MeshDistortMaterial
          color="#56A38D"
          speed={1}
          distort={0.1}
          radius={1}
          transparent
          opacity={0.05}
        />
      </Sphere>

      {/* Connection Bridges */}
      {connections.map((c, i) => (
        <BridgeOfLight key={`bridge-${i}`} startCoords={c.start} endCoords={c.end} />
      ))}

      {/* City Markers */}
      {CITIES.map((city, i) => (
        <group key={`city-${i}`} position={city.pos}>
          <mesh>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color="#D4AF37" />
          </mesh>
          <Html distanceFactor={10} center occlude>
            <div className="text-[10px] md:text-[12px] text-brand-cloud font-sans tracking-widest whitespace-nowrap bg-brand-deep/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-brand-sea/20 pointer-events-none shadow-[0_0_20px_rgba(80,150,242,0.2)]">
              {city.name}
            </div>
          </Html>
        </group>
      ))}

      {/* Star Field/Data Points */}
      <Stars />
    </group>
  );
}

function Stars() {
  const points = useMemo(() => {
    const p = new Float32Array(3000);
    for (let i = 0; i < 3000; i++) {
      // eslint-disable-next-line react-hooks/purity
      p[i] = (Math.random() - 0.5) * 15;
    }
    return p;
  }, []);

  return (
    <Points positions={points} stride={3}>
      <PointMaterial
        transparent
        color="#FDF5E6"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  );
}

export function GlobalResonanceMap() {
  return (
    <div className="w-full h-[600px] relative">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#56A38D" />
        <ResonanceGlobe />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none text-center">
        <h2 className="text-5xl md:text-6xl font-serif text-brand-cloud/10 uppercase tracking-[0.5em]">Peace</h2>
      </div>
    </div>
  );
}
