/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    // Résoudre le problème avec les modules node:
    config.resolve.fallback = {
      ...config.resolve.fallback,
      "node:test/reporters": false,
      "node:test": false,
    };

    // Ignorer les modules node: côté client
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }

    return config;
  },
  // Autres configurations...
  experimental: {
    esmExternals: 'loose',
  },
};

export default nextConfig;