/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cette option permet de dire explicitement à Next de rester sur Webpack
  webpack: (config) => {
    return config;
  },
  // Vous pouvez aussi essayer d'ajouter un objet turbo vide comme suggéré par l'erreur
  experimental: {
    turbo: {},
  },
};

export default nextConfig;