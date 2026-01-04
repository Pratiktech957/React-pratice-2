// ThreeScene.jsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Stars } from "@react-three/drei";

const ThreeScene = () => {
  return (
    <div className="h-[500px] w-full">
      <Canvas camera={{ position: [3, 3, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />

        <Stars radius={50} depth={50} count={3000} factor={4} />

        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh>
            <sphereGeometry args={[1.3, 32, 32]} />
            <meshStandardMaterial color="#6C63FF" wireframe />
          </mesh>
        </Float>

        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};

export default ThreeScene;
