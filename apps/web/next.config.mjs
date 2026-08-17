/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@sassty/types",
    "@sassty/config",
    "@sassty/ui",
    "@sassty/utils",
    "three",
    "@react-three/fiber",
    "@react-three/drei"
  ]
};

export default nextConfig;