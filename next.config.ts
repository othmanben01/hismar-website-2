import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages fusionnées : l'ancienne adresse renvoie vers la page produit principale
  async redirects() {
    return [
      { source: "/dressings", destination: "/placards", permanent: true },
      { source: "/portes-invisibles", destination: "/portes-interieures", permanent: true },
      { source: "/portes-pivot", destination: "/portes-entree", permanent: true },
    ];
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
