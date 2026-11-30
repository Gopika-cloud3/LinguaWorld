"use client";

import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useState, useRef, Suspense } from "react";
import { LocationMarker } from "./location-marker";
import type { Location } from "@/lib/types";

const INITIAL_LOCATIONS: Location[] = [
  { id: "cafe", name: "Café", description: "A warm café for conversations.", position: { x: -5, y: 0, z: -2 }, tags: ["food", "drink", "conversation"] },
  { id: "home", name: "Home", description: "A cozy home with everyday objects.", position: { x: 5, y: 0, z: -2 }, tags: ["daily-life", "home"] },
  { id: "school", name: "School", description: "A place of learning and discovery.", position: { x: 0, y: 0, z: 5 }, tags: ["education", "learning"] },
  { id: "market", name: "Market", description: "A bustling market with goods from around the world.", position: { x: -8, y: 0, z: 4 }, tags: ["shopping", "food"] },
  { id: "library", name: "Library", description: "A quiet place for reading and knowledge.", position: { x: 8, y: 0, z: 3 }, tags: ["reading", "knowledge"] },
];

export function WorldMap() {
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  return (
    <div className="relative w-full h-[600px] md:h-[800px] rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-lingua-warm/20 flex flex-col md:flex-row">
      <div className="w-full md:w-72 bg-white/90 border-r border-white/60 p-4 md:p-6 flex flex-col z-10">
        <h2 className="text-xl font-display font-bold text-lingua-deep mb-4">
          Locations
        </h2>
        <nav className="flex-1 overflow-y-auto space-y-2">
          {INITIAL_LOCATIONS.map((location) => {
            const isSelected = selectedLocation === location.id;
            const isHovered = hoveredLocation === location.id;
            return (
              <Link
                key={location.id}
                href={`/${location.id}`}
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
        {selectedLocation && (
          <div className="mt-4 p-3 bg-white/80 rounded-xl border border-white/60">
            <h3 className="font-bold text-lingua-deep mb-2">
              {INITIAL_LOCATIONS.find((l) => l.id === selectedLocation)?.name ||
                selectedLocation}
            </h3>
            <p className="text-sm text-lingua-deep/80">
              {INITIAL_LOCATIONS.find((l) => l.id === selectedLocation)?.description ||
                ""}
            </p>
          </div>
        )}
      </div>
      <div className="flex-1 relative">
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
              locations={INITIAL_LOCATIONS}
              onSelect={(id) => {
                setSelectedLocation(id);
              }}
              onHoverEnter={(id) => setHoveredLocation(id)}
              onHoverLeave={() => setHoveredLocation(null)}
            />
          </Suspense>
        </Canvas>
        {selectedLocation && (
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md border border-white/60 shadow-lg p-4 rounded-2xl max-w-xs animate-fade-in">
            <h3 className="font-bold text-lingua-deep mb-2">
              {INITIAL_LOCATIONS.find((l) => l.id === selectedLocation)?.name ||
                selectedLocation}
            </h3>
            <p className="text-sm text-lingua-deep/80 mb-3">
              {INITIAL_LOCATIONS.find((l) => l.id === selectedLocation)?.description ||
                ""}
            </p>
            <Link
              href={`/${selectedLocation}`}
              className="w-full interaction-button text-center"
            >
              Enter {INITIAL_LOCATIONS.find((l) => l.id === selectedLocation)?.name || "Location"}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

interface WorldContentProps {
  locations: Location[];
  onSelect: (id: string | null) => void;
  onHoverEnter: (id: string) => void;
  onHoverLeave: () => void;
}

function WorldContent({
  locations,
  onSelect,
  onHoverEnter,
  onHoverLeave,
}: WorldContentProps) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(() => {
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