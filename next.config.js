/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // Turbopack for faster dev builds on Termux
  // experimental: { turbo: {} },
};
module.exports = nextConfig;
