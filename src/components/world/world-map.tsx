"use client";

import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useState, useRef, Suspense } from "react";
import { LocationMarker } from "./location-marker";
import { SceneErrorBoundary } from "./scene-error-boundary";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { LOCATIONS, getLocationById } from "@/data/locations";
import type { Location } from "@/lib/types";

export function WorldMap() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const activeLocation = selectedLocation ? getLocationById(selectedLocation) : undefined;

  const mapFallback = (
    <div className="w-full h-full flex items-center justify-center p-6 text-center bg-lingua-warm/30">
      <div className="max-w-sm">
        <p className="font-display font-bold text-lingua-deep mb-2">
          3D World Map Unavailable
        </p>
        <p className="text-sm text-lingua-deep/80">
          Your browser or device could not initialize WebGL. Select any location
          from the Locations list to explore.
        </p>
      </div>
    </div>
  );

  return (
    <div className="relative w-full h-[600px] md:h-[800px] rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-lingua-warm/20 flex flex-col md:flex-row">
      <div className="w-full md:w-72 bg-white/90 border-r border-white/60 p-4 md:p-6 flex flex-col z-10">
        <h2 className="text-xl font-display font-bold text-lingua-deep mb-4">
          Locations
        </h2>
        <nav className="flex-1 overflow-y-auto space-y-2">
          {LOCATIONS.map((location) => {
            const isSelected = selectedLocation === location.id;
            const isHovered = hoveredLocation === location.id;
            return (
              <Link
                key={location.id}
                href={`/world/${location.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedLocation(location.id);
                }}
                onMouseEnter={() => setHoveredLocation(location.id)}
                onMouseLeave={() => setHoveredLocation(null)}
                className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-lingua-warm text-lingua-deep"
                    : isHovered
                      ? "bg-lingua-warm/50 text-lingua-deep"
                      : "text-lingua-deep/80 hover:bg-white/50 hover:text-lingua-deep"
                }`}
              >
                {location.name}
                <p className="text-xs text-lingua-deep/60 mt-1">
                  {location.tags.join(", ")}
                </p>
              </Link>
            );
          })}
        </nav>
        {activeLocation && (
          <div className="mt-4 p-3 bg-white/80 rounded-xl border border-white/60">
            <h3 className="font-bold text-lingua-deep mb-2">
              {activeLocation.name}
            </h3>
            <p className="text-sm text-lingua-deep/80">
              {activeLocation.description}
            </p>
          </div>
        )}
      </div>
      <div className="flex-1 relative">
        <SceneErrorBoundary fallback={mapFallback}>
          <Canvas
            shadows
            camera={{ position: [0, 6, 12], fov: 45 }}
            gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}
          >
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 20, 10]} intensity={0.8} castShadow />
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              autoRotate={false}
              minDistance={5}
              maxDistance={25}
            />
            <Suspense fallback={null}>
              <WorldContent
                locations={LOCATIONS}
                reducedMotion={reducedMotion}
                onSelect={(id) => {
                  setSelectedLocation(id);
                }}
                onHoverEnter={(id) => setHoveredLocation(id)}
                onHoverLeave={() => setHoveredLocation(null)}
              />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
        {activeLocation && (
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md border border-white/60 shadow-lg p-4 rounded-2xl max-w-xs animate-fade-in">
            <h3 className="font-bold text-lingua-deep mb-2">
              {activeLocation.name}
            </h3>
            <p className="text-sm text-lingua-deep/80 mb-3">
              {activeLocation.description}
            </p>
            <Link
              href={`/world/${activeLocation.id}`}
              className="inline-block w-full px-4 py-2.5 bg-lingua-earth text-white rounded-xl font-medium text-center hover:bg-lingua-terracotta transition-colors focus:outline-none focus:ring-2 focus:ring-lingua-accent focus:ring-offset-2"
            >
              Enter {activeLocation.name}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

interface WorldContentProps {
  locations: Location[];
  reducedMotion: boolean;
  onSelect: (id: string | null) => void;
  onHoverEnter: (id: string) => void;
  onHoverLeave: () => void;
}

function WorldContent({
  locations,
  reducedMotion,
  onSelect,
  onHoverEnter,
  onHoverLeave,
}: WorldContentProps) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(() => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += 0.002;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[6, 32, 32]} />
        <meshStandardMaterial color="#E8E8E8" roughness={0.8} />
      </mesh>
      {locations.map((location) => (
        <LocationMarker
          key={location.id}
          location={location}
          onClick={() => onSelect(location.id)}
          onPointerOver={() => onHoverEnter(location.id)}
          onPointerOut={onHoverLeave}
        />
      ))}
    </group>
  );
}