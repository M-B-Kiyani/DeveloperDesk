import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Float,
  MeshDistortMaterial,
  Text,
  ContactShadows,
  Environment,
} from "@react-three/drei";

const DeskScene = ({ activeView, setActiveView }) => {
  const { viewport } = useThree();
  const monitorRef = useRef();
  const notebookRef = useRef();
  const lampRef = useRef();

  // Animation frames
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (lampRef.current) {
      lampRef.current.intensity = 1.5 + Math.sin(t * 2) * 0.2; // Flickering effect
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 4, 10]} fov={50} />
      <OrbitControls
        enablePan={false}
        enableZoom={activeView === "idle"}
        maxPolarAngle={Math.PI / 2.1}
        minDistance={5}
        maxDistance={15}
        makeDefault
      />

      <Environment preset="city" />
      <ambientLight intensity={0.2} />
      <pointLight
        ref={lampRef}
        position={[2, 3, 2]}
        intensity={2}
        color="#ffccaa"
        castShadow
      />

      {/* Desk Surface */}
      <mesh receiveShadow position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Monitor Group */}
        <group
          ref={monitorRef}
          position={[-1.5, 0.5, 0]}
          onClick={(e) => {
            e.stopPropagation();
            setActiveView("monitor");
          }}
          onPointerOver={() => (document.body.style.cursor = "pointer")}
          onPointerOut={() => (document.body.style.cursor = "auto")}
        >
          {/* Monitor Base */}
          <mesh position={[0, -0.8, 0]}>
            <boxGeometry args={[0.5, 0.1, 0.5]} />
            <meshStandardMaterial color="#333" />
          </mesh>
          <mesh position={[0, -0.4, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.8]} />
            <meshStandardMaterial color="#444" />
          </mesh>
          {/* Monitor Body */}
          <mesh castShadow>
            <boxGeometry args={[3, 2, 0.15]} />
            <meshStandardMaterial color="#222" />
          </mesh>
          {/* Monitor Screen */}
          <mesh position={[0, 0, 0.08]}>
            <planeGeometry args={[2.8, 1.8]} />
            <meshStandardMaterial
              color={activeView === "monitor" ? "#4ade80" : "#111"}
              emissive={activeView === "monitor" ? "#4ade80" : "#000"}
              emissiveIntensity={0.5}
            />
          </mesh>
          <Text
            position={[0, 0, 0.1]}
            fontSize={0.2}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            {activeView === "monitor" ? "TERMINAL ACTIVE" : "CODE"}
          </Text>
        </group>

        {/* Notebook Group */}
        <group
          ref={notebookRef}
          position={[1.5, -0.7, 1]}
          rotation={[0, -0.5, 0]}
          onClick={(e) => {
            e.stopPropagation();
            setActiveView("notebook");
          }}
          onPointerOver={() => (document.body.style.cursor = "pointer")}
          onPointerOut={() => (document.body.style.cursor = "auto")}
        >
          <mesh castShadow>
            <boxGeometry args={[1.5, 0.1, 2]} />
            <meshStandardMaterial color="#f0f0f0" />
          </mesh>
          <mesh position={[0, 0.06, 0]}>
            <planeGeometry args={[1.3, 1.8]} rotation={[-Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#fff" />
          </mesh>
          <Text
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.07, 0]}
            fontSize={0.15}
            color="#333"
          >
            NOTES
          </Text>
        </group>

        {/* Decorative Sphere (Abstract "Brain") */}
        <group position={[3, 1.5, -2]}>
          <mesh>
            <sphereGeometry args={[0.6, 64, 64]} />
            <MeshDistortMaterial
              color="#6366f1"
              speed={3}
              distort={0.4}
              radius={1}
            />
          </mesh>
        </group>
      </Float>

      <ContactShadows
        resolution={1024}
        scale={20}
        blur={2}
        opacity={0.35}
        far={10}
        color="#000"
      />
    </>
  );
};

export default DeskScene;
