import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float, Html } from '@react-three/drei';
import * as THREE from 'three';

// Procedural Robot Component (Panda Edition)
const RobotModel = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Chassis - Black Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2, 0.5, 2]} />
        <meshStandardMaterial color="#050505" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* White "Panda" Panels on Chassis */}
      <mesh position={[0, 0.76, 0]} rotation={[-Math.PI/2, 0, 0]}>
         <planeGeometry args={[1.6, 1.6]} />
         <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} />
      </mesh>
      {/* Black stripe on top */}
       <mesh position={[0, 0.77, 0]} rotation={[-Math.PI/2, 0, 0]}>
         <planeGeometry args={[0.5, 1.6]} />
         <meshBasicMaterial color="#000000" />
      </mesh>
      
      {/* Wheels (Mecanum representation) - White Rollers on Black Hubs */}
      {[[-1.1, 0.5, 1], [1.1, 0.5, 1], [-1.1, 0.5, -1], [1.1, 0.5, -1]].map((pos, idx) => (
        <group position={pos as [number, number, number]} key={idx}>
          {/* Hub */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.4, 0.4, 0.5, 32]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          {/* Rollers (White) */}
           <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.42, 0.42, 0.2, 8]} />
            <meshStandardMaterial color="#ffffff" wireframe />
          </mesh>
        </group>
      ))}

      {/* Lift Structure - Black & White */}
      <group position={[0, 1.5, -0.8]}>
        <mesh position={[-0.8, 0, 0]}>
          <boxGeometry args={[0.15, 3, 0.15]} />
          <meshStandardMaterial color="#ffffff" metalness={0.5} />
        </mesh>
        <mesh position={[0.8, 0, 0]}>
          <boxGeometry args={[0.15, 3, 0.15]} />
          <meshStandardMaterial color="#ffffff" metalness={0.5} />
        </mesh>
        
        {/* Claw Mechanism */}
        <group position={[0, 1, 1]}>
             <mesh rotation={[0,0,0]}>
                <boxGeometry args={[1, 0.4, 0.8]} />
                <meshStandardMaterial color="#000000" metalness={0.8} roughness={0.2} />
             </mesh>
             {/* White Tips */}
             <mesh position={[0.4, 0, 0.45]}>
                <boxGeometry args={[0.1, 0.3, 0.1]} />
                <meshStandardMaterial color="#ffffff" />
             </mesh>
              <mesh position={[-0.4, 0, 0.45]}>
                <boxGeometry args={[0.1, 0.3, 0.1]} />
                <meshStandardMaterial color="#ffffff" />
             </mesh>

              <Html position={[1.2, 0.5, 0]} center transform distanceFactor={5}>
                <div className="bg-white text-black font-mono font-bold text-[10px] px-2 py-1 border border-black">
                   GRIP: ACTIVE
                </div>
             </Html>
        </group>
      </group>

      {/* Electronics Panel */}
      <mesh position={[0, 0.8, 0]}>
         <boxGeometry args={[1.5, 0.1, 1.5]} />
         <meshStandardMaterial color="#111" />
      </mesh>
      
      {/* White Underglow */}
       <pointLight position={[0, 0.2, 0]} color="#ffffff" intensity={3} distance={5} />
    </group>
  );
};

export const Robot3D: React.FC = () => {
  return (
    <div className="w-full h-full relative">
      <div className="absolute top-4 right-4 z-10 text-right pointer-events-none">
        <h3 className="text-white font-display text-4xl leading-none tracking-widest">PANDA<br/>BOT</h3>
        <p className="text-gray-400 font-mono text-xs tracking-widest mt-1">BW-01 CONFIG</p>
      </div>
      
      <Canvas shadows dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[5, 3, 6]} fov={35} />
        <OrbitControls 
            autoRotate 
            autoRotateSpeed={0.8} 
            enableZoom={false} 
            maxPolarAngle={Math.PI / 2} 
            minPolarAngle={Math.PI / 3}
        />
        
        <Environment preset="city" />
        <ambientLight intensity={0.3} />
        
        {/* Crisp White Lighting */}
        <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={8} color="#ffffff" />
        <spotLight position={[-10, 5, 5]} angle={0.5} penumbra={1} intensity={5} color="#eeeeee" />
        <pointLight position={[0, -2, 0]} intensity={1} color="#ffffff" />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.2}>
          <RobotModel />
        </Float>
      </Canvas>
    </div>
  );
};