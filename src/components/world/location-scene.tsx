"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { CharacterAnimationState, LocationSceneConfig } from "@/lib/types";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SceneErrorBoundary } from "./scene-error-boundary";
import { AnimatedCharacter } from "./animated-character";
import { InteractiveProp } from "./interactive-prop";

interface LocationSceneProps {
  scene: LocationSceneConfig;
  selectedPropId: string | null;
  characterSelected: boolean;
  animationState: CharacterAnimationState;
  onSelectProp: (propId: string) => void;
  onSelectCharacter: () => void;
}

export function LocationScene({
  scene,
  selectedPropId,
  characterSelected,
  animationState,
  onSelectProp,
  onSelectCharacter,
}: LocationSceneProps) {
  const reducedMotion = useReducedMotion();

  const fallbackView = (
    <div className="w-full h-full flex items-center justify-center p-6 text-center bg-lingua-warm/40">
      <div className="max-w-sm">
        <p className="font-display font-bold text-lingua-deep mb-2">
          3D View Unavailable
        </p>
        <p className="text-sm text-lingua-deep/80">
          Your browser or device could not initialize WebGL. Use the interactive
          object and character buttons below to explore this location.
        </p>
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-[380px] md:h-[520px] rounded-2xl overflow-hidden border border-white/60 shadow-xl">
      <SceneErrorBoundary fallback={fallbackView}>
        <Canvas
          shadows
          camera={{ position: [0, 3.2, 6.2], fov: 45 }}
          gl={{ powerPreference: "high-performance", antialias: true }}
        >
          <color attach="background" args={[scene.theme.skyColor]} />
          <ambientLight intensity={0.75} color={scene.theme.ambientColor} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.0}
            castShadow
          />
          <OrbitControls
            enablePan={false}
            minDistance={3.5}
            maxDistance={10}
            maxPolarAngle={Math.PI / 2 - 0.05}
          />
          <Suspense fallback={null}>
            {/* Stylized Floor */}
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, 0, 0]}
              receiveShadow
            >
              <circleGeometry args={[7, 48]} />
              <meshStandardMaterial
                color={scene.theme.floorColor}
                roughness={0.85}
              />
            </mesh>

            {/* Back Wall */}
            <mesh position={[0, 2.2, -3.2]} receiveShadow>
              <boxGeometry args={[9, 4.4, 0.2]} />
              <meshStandardMaterial
                color={scene.theme.wallColor}
                roughness={0.9}
              />
            </mesh>

            {/* Center Counter / Table */}
            <mesh position={[0.6, 0.42, -0.1]} castShadow receiveShadow>
              <boxGeometry args={[2.6, 0.84, 1.3]} />
              <meshStandardMaterial
                color={scene.theme.accentColor}
                roughness={0.75}
              />
            </mesh>

            <AnimatedCharacter
              character={scene.character}
              animationState={animationState}
              isSelected={characterSelected}
              reducedMotion={reducedMotion}
              onSelect={onSelectCharacter}
            />

            {scene.props.map((prop) => (
              <InteractiveProp
                key={prop.id}
                prop={prop}
                isSelected={selectedPropId === prop.id}
                reducedMotion={reducedMotion}
                onSelect={() => onSelectProp(prop.id)}
              />
            ))}
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
