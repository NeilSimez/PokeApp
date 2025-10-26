/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
    srcDir: "src",
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
    ],
  },
};

module.exports = nextConfig;
