import { Canvas } from "@react-three/fiber";
import {
  Float,
  Html,
  OrbitControls,
  PerspectiveCamera,
  Text,
} from "@react-three/drei";
import * as THREE from "three";

const Monitor = () => {
  return (
    <group>
      {/* Screen Frame */}
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[3, 2, 0.2]} />
        <meshStandardMaterial color="#1A1A1A" />
      </mesh>

      {/* Screen Display */}
      <mesh position={[0, 1, 0.11]}>
        <planeGeometry args={[2.8, 1.8]} />
        <meshStandardMaterial color="#111" emissive="#0A0A0A" />
      </mesh>

      {/* Monitor Stand */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 1.5, 32]} />
        <meshStandardMaterial color="#2A2A2A" />
      </mesh>

      {/* Base */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[1.5, 0.2, 1]} />
        <meshStandardMaterial color="#2A2A2A" />
      </mesh>
    </group>
  );
};

const Keyboard = () => {
  return (
    <mesh position={[0, -1.1, 1]}>
      <boxGeometry args={[2, 0.15, 0.8]} />
      <meshStandardMaterial color="#333" />
    </mesh>
  );
};

const Mouse = () => {
  return (
    <mesh position={[1.3, -1.1, 1]}>
      <sphereGeometry args={[0.25, 32, 32]} />
      <meshStandardMaterial color="#444" />
    </mesh>
  );
};

const Desk = () => {
  return (
    <mesh position={[0, -1.25, 0]}>
      <boxGeometry args={[6, 0.3, 3]} />
      <meshStandardMaterial color="#222" roughness={0.7} metalness={0.2} />
    </mesh>
  );
};

const FloatingSkill = ({ text, position, color = "white" }) => {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
      <Text
        position={position}
        fontSize={0.5}
        color={color}
        outlineWidth={0.02}
        outlineColor="black"
      >
        {text}
      </Text>
    </Float>
  );
};

const SkillsPC = () => {
  return (
    <div className="h-[600px] w-full">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[5, 3, 8]} />

        {/* Soft Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />

        {/* Desk */}
        <Desk />

        {/* PC Setup Floating Slightly */}
        <Float speed={1} rotationIntensity={0.4} floatIntensity={0.5}>
          <Monitor />
          <Keyboard />
          <Mouse />
        </Float>

        {/* Floating Skills Labels */}
        <FloatingSkill text="React" position={[-3, 2, 0]} color="#61DBFB" />
        <FloatingSkill text="Node.js" position={[3, 2, 0]} color="#83CD29" />
        <FloatingSkill text="MongoDB" position={[0, 2.5, -3]} color="#4FAA41" />
        <FloatingSkill text="Python" position={[-2, 1, -3]} color="#FFE873" />
        <FloatingSkill text="AI / ML" position={[2, 1, -3]} color="#FF66CC" />

        {/* Controls */}
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};

export default SkillsPC;
