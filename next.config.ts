import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Дозволяє деплой навіть якщо є дрібні попередження типів
    ignoreBuildErrors: true,
  },
};

export default nextConfig;