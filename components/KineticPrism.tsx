"use client";

import * as THREE from "three";
import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRouter } from "next/navigation";

const NUM_SPHERES = 600;

export function KineticPrism() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const router = useRouter();
  
  // Create original positions on a sphere
  const { positions, dummy, color } = useMemo(() => {
    const positions = [];
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const radius = 2.2; // Reduced for better composition
    
    // Fibonacci sphere for even distribution
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NUM_SPHERES; i++) {
      const y = 1 - (i / (NUM_SPHERES - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      
      positions.push(new THREE.Vector3(x * radius, y * radius, z * radius));
    }
    return { positions, dummy, color };
  }, []);

  const { pointer, camera, raycaster } = useThree();
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);

  useFrame(() => {
    if (!meshRef.current) return;
    
    // Rotate the whole instanced group slowly
    meshRef.current.rotation.y += 0.003;
    meshRef.current.rotation.x += 0.001;

    // Find cursor intersection in 3D (Z=0 plane)
    raycaster.setFromCamera(pointer, camera);
    const target = new THREE.Vector3();
    raycaster.ray.intersectPlane(plane, target);
    
    // Convert target to local space of the mesh
    meshRef.current.worldToLocal(target);

    // Apply repulsion array
    for (let i = 0; i < NUM_SPHERES; i++) {
        const origPos = positions[i];
        const currentPos = new THREE.Vector3();
        meshRef.current.getMatrixAt(i, dummy.matrix);
        currentPos.setFromMatrixPosition(dummy.matrix);

        // calculate distance to pointer inside local space
        const dist = target.distanceTo(origPos);
        
        let repelForce = 0;
        let isWhite = false;
        
        // Spread threshold and repel magnitude
        if (dist < 1.5) {
            repelForce = (1.5 - dist) * 1.2;
            isWhite = true;
        }

        // new target pos
        const dir = origPos.clone().sub(target).normalize();
        const targetPos = origPos.clone().add(dir.multiplyScalar(repelForce));
        
        // Lerp position tightly for smooth animation
        currentPos.lerp(targetPos, 0.1);
        
        dummy.position.copy(currentPos);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);

        // Colors logic: lerp to themed colors when close
        if (isWhite) {
            const glowIntensity = Math.max(0, 1 - (dist / 1.0));
            color.lerpColors(new THREE.Color('#050b1a'), new THREE.Color('#5CB9F2'), glowIntensity);
        } else {
            // Lerp back to base smoothly
            color.lerpColors(new THREE.Color('#5CB9F2'), new THREE.Color('#050b1a'), 0.1);
        }
        meshRef.current.setColorAt(i, color);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  const handleFaceClick = (path: string) => {
    router.push(path);
  };

  const sections = [
    { label: "Peace Map", path: "/map", pos: [0, 2.8, 0] as [number, number, number] },
    { label: "Manifesto", path: "/manifesto", pos: [2.7, 0.9, 0] as [number, number, number] },
    { label: "Intent", path: "/intent", pos: [-2.7, 0.9, 0] as [number, number, number] },
    { label: "Pledge", path: "/pledge", pos: [-1.7, -2.3, 0] as [number, number, number] },
    { label: "Contact", path: "/contact", pos: [1.7, -2.3, 0] as [number, number, number] },
  ];

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, NUM_SPHERES]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      {/* Floating Interactive Labels */}
      {sections.map((s, i) => (
        <Html 
          key={i} 
          position={s.pos} 
          center 
          distanceFactor={15}
        >
          <button
            onClick={() => handleFaceClick(s.path)}
            className="pointer-events-auto px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-brand-white bg-brand-deep/20 backdrop-blur-xl hover:bg-brand-sky hover:text-brand-deep cursor-pointer transition-all duration-500 whitespace-nowrap border border-brand-sky/30 uppercase shadow-[0_0_25px_rgba(80,150,242,0.3)] rounded-full hover:px-6 hover:tracking-[0.3em]"
          >
            {s.label}
          </button>
        </Html>
      ))}
    </group>
  );
}
