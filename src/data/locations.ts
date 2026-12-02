import type { Location } from "@/lib/types";

export const LOCATIONS: Location[] = [
  {
    id: "cafe",
    name: "Café",
    description: "A warm café for conversations.",
    position: { x: -5, y: 0, z: -2 },
    tags: ["food", "drink", "conversation"],
  },
  {
    id: "home",
    name: "Home",
    description: "A cozy home with everyday objects.",
    position: { x: 5, y: 0, z: -2 },
    tags: ["daily-life", "home"],
  },
  {
    id: "school",
    name: "School",
    description: "A place of learning and discovery.",
    position: { x: 0, y: 0, z: 5 },
    tags: ["education", "learning"],
  },
  {
    id: "market",
    name: "Market",
    description: "A bustling market with goods from around the world.",
    position: { x: -8, y: 0, z: 4 },
    tags: ["shopping", "food"],
  },
  {
    id: "library",
    name: "Library",
    description: "A quiet place for reading and knowledge.",
    position: { x: 8, y: 0, z: 3 },
    tags: ["reading", "knowledge"],
  },
  {
    id: "restaurant",
    name: "Restaurant",
    description: "A cozy restaurant for dining etiquette and regional cuisine.",
    position: { x: -4, y: 0, z: 7 },
    tags: ["food", "dining", "etiquette"],
  },
  {
    id: "airport",
    name: "Airport",
    description: "An international terminal for travel phrases, boarding, and directions.",
    position: { x: 4, y: 0, z: 7 },
    tags: ["travel", "transport", "directions"],
  },
];

export function getLocationById(id: string): Location | undefined {
  return LOCATIONS.find((location) => location.id === id);
}
