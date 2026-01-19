import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";

export function FloatingShape({ position, color, label }) {
  const meshRef = useRef();

  // This hook runs every frame
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    // Subtle rotation
    meshRef.current.rotation.x = Math.sin(time / 2) * 0.2;
    meshRef.current.rotation.y = Math.cos(time / 2) * 0.2;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
        />
        {/* Label for the skill */}
        <Text position={[0, -0.5, 0]} fontSize={0.2} color="white">
          {label}
        </Text>
      </mesh>
    </Float>
  );
}
