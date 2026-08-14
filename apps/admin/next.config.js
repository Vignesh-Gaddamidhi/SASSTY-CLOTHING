const { validateClientEnv } = require("@sassty/config");

validateClientEnv();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@sassty/ui", "@sassty/types", "@sassty/utils", "@sassty/config"],
};

module.exports = nextConfig;
