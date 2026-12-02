import { notFound } from "next/navigation";
import { LOCATIONS, getLocationById } from "@/data/locations";
import { getLocationScene } from "@/data/location-scenes";
import { LocationExperience } from "@/components/world/location-experience";

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({
    locationId: location.id,
  }));
}

export default function LocationPage({
  params,
}: {
  params: { locationId: string };
}) {
  const location = getLocationById(params.locationId);
  const scene = getLocationScene(params.locationId);

  if (!location || !scene) {
    notFound();
  }

  return <LocationExperience location={location} scene={scene} />;
}
