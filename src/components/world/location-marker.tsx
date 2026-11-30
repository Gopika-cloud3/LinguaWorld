"use client";

import { useRef } from "react";
import type { Mesh } from "three";
import type { Location } from "@/lib/types";

interface LocationMarkerProps {
  location: Location;
  onClick: () => void;
  onPointerOver?: () => void;
  onPointerOut?: () => void;
}

export function LocationMarker({
  location,
  onClick,
  onPointerOver,
  onPointerOut,
}: LocationMarkerProps) {
  const meshRef = useRef<Mesh>(null!);

  return (
    <mesh
      ref={meshRef}
      position={[location.position.x, 1, location.position.z]}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      scale={[0.8, 0.8, 0.8]}
    >
      <circleGeometry args={[0.6, 32]} />
      <meshBasicMaterial color="#C38D5E" transparent opacity={0.9} />
    </mesh>
  );
}