export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDistance(x: number, y: number, z: number): number {
  return Math.sqrt(x * x + y * y + z * z);
}