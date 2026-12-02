"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import type { InteractivePropConfig, PropShape } from "@/lib/types";

interface InteractivePropProps {
  prop: InteractivePropConfig;
  isSelected: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}

function PropGeometry({ shape, color }: { shape: PropShape; color: string }) {
  switch (shape) {
    case "cup":
      return (
        <group>
          <mesh castShadow>
            <cylinderGeometry args={[0.14, 0.11, 0.22, 20]} />
            <meshStandardMaterial color={color} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.12, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.16, 0.03, 24]} />
            <meshStandardMaterial color={color} roughness={0.3} />
          </mesh>
        </group>
      );
    case "croissant":
      return (
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.14, 0.06, 12, 20, Math.PI * 1.3]} />
          <meshStandardMaterial color={color} roughness={0.75} />
        </mesh>
      );
    case "board":
      return (
        <group>
          <mesh castShadow>
            <boxGeometry args={[1.6, 1.0, 0.08]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
          <mesh position={[0, 0, -0.05]}>
            <boxGeometry args={[1.72, 1.12, 0.04]} />
            <meshStandardMaterial color="#8D6E63" roughness={0.7} />
          </mesh>
        </group>
      );
    case "machine":
      return (
        <group>
          <mesh castShadow>
            <boxGeometry args={[0.55, 0.6, 0.45]} />
            <meshStandardMaterial color={color} metalness={0.4} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.34, 0]}>
            <boxGeometry args={[0.58, 0.06, 0.48]} />
            <meshStandardMaterial color="#D4A373" metalness={0.5} roughness={0.3} />
          </mesh>
        </group>
      );
    case "armchair":
      return (
        <group position={[0, 0.35, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.85, 0.35, 0.8]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.35, -0.3]} castShadow>
            <boxGeometry args={[0.85, 0.65, 0.2]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
        </group>
      );
    case "teapot":
      return (
        <group>
          <mesh castShadow>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial color={color} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <sphereGeometry args={[0.05, 12, 12]} />
            <meshStandardMaterial color="#D4A373" roughness={0.4} />
          </mesh>
        </group>
      );
    case "globe":
      return (
        <group>
          <mesh position={[0, 0.18, 0]} castShadow>
            <sphereGeometry args={[0.24, 24, 24]} />
            <meshStandardMaterial color={color} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.04, 0.14, 0.18, 16]} />
            <meshStandardMaterial color="#8D6E63" roughness={0.6} />
          </mesh>
        </group>
      );
    case "stall":
      return (
        <group position={[0, 0.5, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.3, 0.9, 0.7]} />
            <meshStandardMaterial color="#A47148" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.95, 0]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[1.5, 0.1, 0.95]} />
            <meshStandardMaterial color={color} roughness={0.7} />
          </mesh>
        </group>
      );
    case "basket":
      return (
        <mesh castShadow>
          <cylinderGeometry args={[0.24, 0.16, 0.22, 16]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
      );
    case "lamp":
      return (
        <group>
          <mesh position={[0, 0.22, 0]} castShadow>
            <coneGeometry args={[0.22, 0.24, 20]} />
            <meshStandardMaterial color={color} roughness={0.5} emissive={color} emissiveIntensity={0.2} />
          </mesh>
          <mesh position={[0, -0.02, 0]}>
            <cylinderGeometry args={[0.03, 0.12, 0.3, 16]} />
            <meshStandardMaterial color="#5D4037" roughness={0.6} />
          </mesh>
        </group>
      );
    case "plate":
      return (
        <group>
          <mesh castShadow>
            <cylinderGeometry args={[0.24, 0.2, 0.04, 24]} />
            <meshStandardMaterial color={color} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.15, 0.14, 0.02, 24]} />
            <meshStandardMaterial color="#E6CCB2" roughness={0.35} />
          </mesh>
        </group>
      );
    case "candle":
      return (
        <group>
          <mesh castShadow>
            <cylinderGeometry args={[0.07, 0.08, 0.24, 16]} />
            <meshStandardMaterial color={color} roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.17, 0]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.8} />
          </mesh>
        </group>
      );
    case "suitcase":
      return (
        <group>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.52, 0.22]} />
            <meshStandardMaterial color={color} roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.18, 0.08, 0.06]} />
            <meshStandardMaterial color="#3E3A39" roughness={0.5} />
          </mesh>
        </group>
      );
    case "ticket":
      return (
        <group>
          <mesh rotation={[-0.1, 0.2, 0]} castShadow>
            <boxGeometry args={[0.34, 0.03, 0.16]} />
            <meshStandardMaterial color={color} roughness={0.5} />
          </mesh>
          <mesh position={[0.08, 0.02, 0]} rotation={[-0.1, 0.2, 0]}>
            <boxGeometry args={[0.08, 0.01, 0.12]} />
            <meshStandardMaterial color="#2B6CB0" roughness={0.5} />
          </mesh>
        </group>
      );
    case "book":
    default:
      return (
        <mesh castShadow>
          <boxGeometry args={[0.36, 0.08, 0.26]} />
          <meshStandardMaterial color={color} roughness={0.75} />
        </mesh>
      );
  }
}

export function InteractiveProp({
  prop,
  isSelected,
  reducedMotion,
  onSelect,
}: InteractivePropProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    if (!reducedMotion && (isSelected || hovered)) {
      groupRef.current.position.y =
        prop.position[1] + Math.sin(clock.getElapsedTime() * 3) * 0.04;
    } else {
      groupRef.current.position.y = prop.position[1];
    }
  });

  const scale = isSelected ? 1.12 : hovered ? 1.06 : 1;

  return (
    <group
      ref={groupRef}
      position={prop.position}
      scale={[scale, scale, scale]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <PropGeometry shape={prop.shape} color={prop.color} />
      {(isSelected || hovered) && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, 0]}>
          <ringGeometry args={[0.28, 0.35, 24]} />
          <meshBasicMaterial
            color="#C38D5E"
            transparent
            opacity={isSelected ? 0.9 : 0.5}
          />
        </mesh>
      )}
    </group>
  );
}
