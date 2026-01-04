import { Canvas } from "@react-three/fiber";
import { Float, Html, OrbitControls } from "@react-three/drei";

const ProjectBox = ({ title, position }) => (
  <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
    <mesh position={position}>
      <boxGeometry args={[2, 1, 0.5]} />
      <meshStandardMaterial color="#915EFF" />

      {/* HTML overlay for text */}
      <Html position={[0, 0, 0.6]} center>
        <div className="bg-black/50 px-4 py-2 rounded-xl text-white text-sm">
          {title}
        </div>
      </Html>
    </mesh>
  </Float>
);

const Project3D = () => {
  return (
    <div className="h-[450px] w-full">
      <Canvas camera={{ position: [0, 2, 8] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />

        {/* Rotating Projects */}
        <ProjectBox title="AI Chatbot" position={[3, 0, 0]} />
        <ProjectBox title="3D Portfolio" position={[-3, 0, 0]} />
        <ProjectBox title="ML Dashboard" position={[0, 0, 3]} />
        <ProjectBox title="LMS System" position={[0, 0, -3]} />

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};

export default Project3D;
