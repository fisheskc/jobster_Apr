// /** @type {import('next').NextConfig} */
import type { NextConfig } from 'next'
// import type { NextConfig } from 'next';
import type { Configuration } from 'webpack';
// import path from 'path';
// import { fileURLToPath } from 'url';

// const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  webpack: (config: Configuration) => {
    // Suppress source map warnings from node_modules
    config.ignoreWarnings = [
      ...(config.ignoreWarnings || []),
      { module: /node_modules/, message: /Failed to parse source map/ }
    ];
    return config;
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;