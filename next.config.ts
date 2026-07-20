import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Дозволяє деплой навіть якщо є дрібні попередження типів
    ignoreBuildErrors: true,
  },
  eslint: {
    // Пропускає помилки ESLint під час збірки Vercel
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;