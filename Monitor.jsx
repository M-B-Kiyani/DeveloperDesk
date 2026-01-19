import { Html } from "@react-three/drei";
import { Terminal } from "lucide-react";

export default function Monitor() {
  return (
    <group position={[0, 1.25, -0.5]}>
      {/* Physical Frame */}
      <mesh castShadow>
        <boxGeometry args={[3.2, 1.9, 0.2]} />
        <meshStandardMaterial color="#111" roughness={0.5} />
      </mesh>
      <mesh position={[0, -1, 0]}>
        <boxGeometry args={[0.5, 0.1, 0.5]} />
        <meshStandardMaterial color="#111" />
      </mesh>

      {/* Screen Content */}
      <Html transform occlude distanceFactor={1.4} position={[0, 0, 0.11]}>
        <div className="monitor-screen">
          <div className="terminal-header">
            <Terminal size={14} />
            <span>portfolio_os -- v2.0</span>
          </div>
          <div className="terminal-body">
            <p className="cmd">System initialized...</p>
            <p className="cmd">Welcome to my digital workspace.</p>
            <div className="project-card">
              <h3>React Dashboard</h3>
              <p>Real-time analytics with 3D data visualization.</p>
            </div>
            <div className="project-card">
              <h3>Web3 Wallet</h3>
              <p>Secure crypto interface with custom shaders.</p>
            </div>
          </div>
        </div>
      </Html>
    </group>
  );
}
