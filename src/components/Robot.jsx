import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

const Robot = () => {
  return (
    <div className="h-[300px] w-full">
      <Canvas camera={{ position: [0, 1, 6] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 3]} />

        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.3}>
          {/* Robot Head */}
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[1.5, 1, 1]} />
            <meshStandardMaterial color="#00E5FF" />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.4, 1.3, 0.55]}>
            <sphereGeometry args={[0.1, 32, 32]} />
            <meshStandardMaterial color="black" />
          </mesh>
          <mesh position={[0.4, 1.3, 0.55]}>
            <sphereGeometry args={[0.1, 32, 32]} />
            <meshStandardMaterial color="black" />
          </mesh>

          {/* Body */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.7, 1, 2, 32]} />
            <meshStandardMaterial color="#6C63FF" />
          </mesh>
        </Float>
      </Canvas>
    </div>
  );
};

export default Robot;
