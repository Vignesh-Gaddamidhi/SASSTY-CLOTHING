/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@sassty/types", "@sassty/config", "@sassty/ui", "@sassty/utils"]
};

export default nextConfig;