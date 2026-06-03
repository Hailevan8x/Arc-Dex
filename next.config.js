/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false, net: false, tls: false,
        crypto: false, stream: false, path: false,
      };
    }
    return config;
  },
  experimental: {
    serverComponentsExternalPackages: [
      '@circle-fin/app-kit',
      '@circle-fin/adapter-viem-v2',
    ],
  },
};

module.exports = nextConfig;
