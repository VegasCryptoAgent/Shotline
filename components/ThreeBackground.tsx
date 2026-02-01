
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const StarField = ({ count = 2000 }: { count?: number }) => {
  const mesh = useRef<THREE.Points>(null!);
  const { mouse, viewport } = useThree();

  // Create initial positions and store them as "home" positions
  const [positions, homePositions, velocities, phases] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const home = new Float32Array(count * 3);
    const vels = new Float32Array(count * 3);
    const phs = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 40;
      const y = (Math.random() - 0.5) * 40;
      const z = (Math.random() - 0.5) * 20 - 10;
      
      pos[i * 3] = home[i * 3] = x;
      pos[i * 3 + 1] = home[i * 3 + 1] = y;
      pos[i * 3 + 2] = home[i * 3 + 2] = z;
      
      vels[i * 3] = vels[i * 3 + 1] = vels[i * 3 + 2] = 0;
      phs[i] = Math.random() * Math.PI * 2;
    }
    return [pos, home, vels, phs];
  }, [count]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const posAttr = mesh.current.geometry.attributes.position;
    
    // Project mouse to approximate world coordinates
    const mx = (mouse.x * viewport.width) / 2;
    const my = (mouse.y * viewport.height) / 2;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      
      // Current position
      let x = posAttr.array[idx];
      let y = posAttr.array[idx + 1];
      let z = posAttr.array[idx + 2];

      // Distance from mouse
      const dx = mx - x;
      const dy = my - y;
      const distSq = dx * dx + dy * dy;
      const dist = Math.sqrt(distSq);

      // Repulsion force
      if (dist < 3) {
        const force = (3 - dist) * 0.02;
        velocities[idx] -= dx * force;
        velocities[idx + 1] -= dy * force;
      }

      // Return to home force (Spring-like)
      const hx = homePositions[idx];
      const hy = homePositions[idx + 1];
      const hz = homePositions[idx + 2];
      
      velocities[idx] += (hx - x) * 0.01;
      velocities[idx + 1] += (hy - y) * 0.01;
      velocities[idx + 2] += (hz - z) * 0.01;

      // Friction
      velocities[idx] *= 0.92;
      velocities[idx + 1] *= 0.92;
      velocities[idx + 2] *= 0.92;

      // Update position
      posAttr.array[idx] += velocities[idx];
      posAttr.array[idx + 1] += velocities[idx + 1];
      posAttr.array[idx + 2] += velocities[idx + 2];
    }
    
    posAttr.needsUpdate = true;
    
    // Twinkle effect via point size or opacity variation (simulated by global rotation)
    mesh.current.rotation.z = time * 0.02;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#ffffff"
        transparent
        opacity={0.4}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const AnimatedShape = ({ position, color, speed, factor, size }: any) => {
  const mesh = useRef<THREE.Mesh>(null!);
  const { mouse, viewport } = useThree();
  const initialPosition = useMemo(() => new THREE.Vector3(...position), [position]);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Gentle rotation
    mesh.current.rotation.x = Math.sin(time * speed * 0.5) * 0.1;
    mesh.current.rotation.y = Math.cos(time * speed * 0.5) * 0.1;

    // Project mouse to world space at the shape's depth
    const mx = (mouse.x * viewport.width) / 2;
    const my = (mouse.y * viewport.height) / 2;
    const mousePos = new THREE.Vector3(mx, my, initialPosition.z);

    // Calculate distance and direction for repulsion
    const direction = new THREE.Vector3().subVectors(initialPosition, mousePos);
    const distance = direction.length();
    const repulsionRadius = 7;
    
    let targetX = initialPosition.x;
    let targetY = initialPosition.y;

    if (distance < repulsionRadius) {
      // Move away from cursor
      const repulsionStrength = (repulsionRadius - distance) * 0.25;
      direction.normalize().multiplyScalar(repulsionStrength);
      targetX += direction.x;
      targetY += direction.y;
    }

    // Smoothly interpolate to target position
    mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, targetX, 0.05);
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, targetY, 0.05);
  });

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={2}>
      <Sphere ref={mesh} position={position} args={[size, 128, 128]}>
        <MeshDistortMaterial
          color={color}
          speed={speed}
          distort={factor}
          radius={1}
          metalness={1}
          roughness={0}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </Sphere>
    </Float>
  );
};

const Scene = () => {
  const { mouse } = useThree();
  const lightRef = useRef<THREE.PointLight>(null!);

  useFrame(() => {
    lightRef.current.position.x = mouse.x * 10;
    lightRef.current.position.y = mouse.y * 10;
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight ref={lightRef} position={[10, 10, 10]} intensity={2} color="#ffffff" />
      <spotLight position={[0, 10, 0]} intensity={1} angle={0.3} penumbra={1} color="#6366f1" />
      
      <StarField count={1500} />
      
      <AnimatedShape position={[5, 2, -5]} color="#4f46e5" speed={2} factor={0.4} size={1.5} />
      <AnimatedShape position={[-6, -4, -8]} color="#db2777" speed={1.5} factor={0.7} size={2.5} />
      <AnimatedShape position={[0, 6, -12]} color="#14b8a6" speed={1.2} factor={0.3} size={3} />
      
      <fog attach="fog" args={['#000', 8, 30]} />
    </>
  );
};

const ThreeBackground: React.FC = () => {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 12], fov: 40 }}>
        <Scene />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
