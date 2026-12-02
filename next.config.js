/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
  },
  transpilePackages: ["@react-three/drei", "@react-three/fiber", "three"],
};

module.exports = nextConfig;