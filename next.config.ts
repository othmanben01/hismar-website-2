import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/habillage-mural", destination: "/cuisines", permanent: true }];
  },
  images: {
    formats: ['image/avif', 'image/webp'], // AVIF : images ~20-30 % plus légères
    qualities: [60, 75], // 60 pour l'image du hero (élément le plus lourd au chargement)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/v0/b/**',
      },
    ],
  },
};

export default nextConfig;
