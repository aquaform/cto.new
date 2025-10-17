/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  experimental: {
    serverActions: true,
    typedRoutes: true
  }
};

export default nextConfig;
