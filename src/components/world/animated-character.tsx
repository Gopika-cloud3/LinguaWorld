"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import type { CharacterAnimationState, CharacterConfig } from "@/lib/types";

interface AnimatedCharacterProps {
  character: CharacterConfig;
  animationState: CharacterAnimationState;
  isSelected: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}

export function AnimatedCharacter({
  character,
  animationState,
  isSelected,
  reducedMotion,
  onSelect,
}: AnimatedCharacterProps) {
  const rootRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const rightArmRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (reducedMotion || !rootRef.current) return;
    const t = clock.getElapsedTime();

    // Gentle idle breathing
    rootRef.current.position.y =
      character.position[1] + Math.sin(t * 2) * 0.03;

    if (headRef.current) {
      if (animationState === "nod") {
        headRef.current.rotation.x = Math.sin(t * 6) * 0.16;
      } else if (animationState === "talk") {
        headRef.current.rotation.x = Math.sin(t * 8) * 0.08;
        headRef.current.rotation.y = Math.sin(t * 3) * 0.08;
      } else {
        headRef.current.rotation.x = 0;
        headRef.current.rotation.y = Math.sin(t * 0.8) * 0.08;
      }
    }

    if (rightArmRef.current) {
      if (animationState === "wave") {
        rightArmRef.current.rotation.z = -2.2 + Math.sin(t * 6) * 0.35;
      } else if (animationState === "talk") {
        rightArmRef.current.rotation.z = -0.35 + Math.sin(t * 5) * 0.2;
      } else {
        rightArmRef.current.rotation.z = -0.15;
      }
    }
  });

  return (
    <group
      ref={rootRef}
      position={character.position}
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
      {/* Selection / hover ring */}
      {(isSelected || hovered) && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[0.48, 0.58, 32]} />
          <meshBasicMaterial
            color={character.accentColor}
            transparent
            opacity={isSelected ? 0.9 : 0.5}
          />
        </mesh>
      )}

      {/* Legs */}
      <mesh position={[-0.14, 0.35, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.4, 8, 12]} />
        <meshStandardMaterial color="#3E3A39" roughness={0.8} />
      </mesh>
      <mesh position={[0.14, 0.35, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.4, 8, 12]} />
        <meshStandardMaterial color="#3E3A39" roughness={0.8} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 0.95, 0]} castShadow>
        <capsuleGeometry args={[0.24, 0.45, 8, 16]} />
        <meshStandardMaterial color={character.outfitColor} roughness={0.7} />
      </mesh>

      {/* Left Arm */}
      <mesh position={[-0.33, 0.95, 0]} rotation={[0, 0, 0.15]} castShadow>
        <capsuleGeometry args={[0.075, 0.36, 8, 12]} />
        <meshStandardMaterial color={character.outfitColor} roughness={0.7} />
      </mesh>

      {/* Right Arm (animated for wave/talk) */}
      <mesh
        ref={rightArmRef}
        position={[0.33, 0.95, 0]}
        rotation={[0, 0, -0.15]}
        castShadow
      >
        <capsuleGeometry args={[0.075, 0.36, 8, 12]} />
        <meshStandardMaterial color={character.outfitColor} roughness={0.7} />
      </mesh>

      {/* Head */}
      <group ref={headRef} position={[0, 1.55, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.24, 24, 24]} />
          <meshStandardMaterial color={character.skinColor} roughness={0.6} />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.08, 0.03, 0.21]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color="#2D2424" />
        </mesh>
        <mesh position={[0.08, 0.03, 0.21]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color="#2D2424" />
        </mesh>
      </group>
    </group>
  );
}
