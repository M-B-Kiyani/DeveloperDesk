import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Loader } from "@react-three/drei";
import DeskScene from "./components/DeskScene";
import Overlay from "./components/Overlay";

const App = () => {
  const [activeView, setActiveView] = useState("idle");

  return (
    <div className="relative w-full h-full bg-[#050505]">
      {/* 3D Scene Layer */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 5, 12], fov: 45 }}
        className="cursor-move"
      >
        <Suspense fallback={null}>
          <DeskScene activeView={activeView} setActiveView={setActiveView} />
        </Suspense>
      </Canvas>

      {/* 2D UI Overlay Layer */}
      <Overlay activeView={activeView} onClose={() => setActiveView("idle")} />

      {/* Persistent Navigation */}
      <nav className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full z-40">
        <button
          onClick={() => setActiveView("monitor")}
          className={`px-4 py-1 rounded-full text-xs font-mono tracking-widest transition-all ${activeView === "monitor" ? "bg-white text-black" : "hover:bg-white/10"}`}
        >
          CODE
        </button>
        <div className="w-[1px] h-4 bg-white/20"></div>
        <button
          onClick={() => setActiveView("notebook")}
          className={`px-4 py-1 rounded-full text-xs font-mono tracking-widest transition-all ${activeView === "notebook" ? "bg-white text-black" : "hover:bg-white/10"}`}
        >
          BLOG
        </button>
        <div className="w-[1px] h-4 bg-white/20"></div>
        <button
          onClick={() => setActiveView("contact")}
          className={`px-4 py-1 rounded-full text-xs font-mono tracking-widest transition-all ${activeView === "contact" ? "bg-white text-black" : "hover:bg-white/10"}`}
        >
          CONTACT
        </button>
      </nav>

      {/* Three.js Loader */}
      <Loader
        containerStyles={{ background: "#050505" }}
        innerStyles={{ width: "300px", height: "2px", background: "#333" }}
        barStyles={{ background: "#6366f1" }}
      />

      {/* Custom Global CSS for Scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in {
          animation: fade-in 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
