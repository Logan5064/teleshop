/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    externalDir: true,
    serverComponentsExternalPackages: ['pg']
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  webpack: (config, { dev, isServer, nextRuntime }) => {
    // Исключаем pg из middleware (Edge Runtime)
    if (nextRuntime === 'edge') {
      return config
    }
    
    // Настройка для hot reload в Docker
    if (dev && !isServer) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: ['**/node_modules/**', '**/.git/**', '**/.next/**']
      }
    }
    
    // Настройка для Docker development
    if (dev) {
      config.devtool = 'eval-source-map'
    }
    
    if (!isServer) {
      config.externals = config.externals || {};
      config.externals.pg = 'commonjs pg';
    }
    
    if (!dev && !isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          ...config.optimization.splitChunks,
          chunks: 'all',
        }
      }
    }
    return config
  },
  trailingSlash: false,
  poweredByHeader: false,
  
  async rewrites() {
    return [
      {
        source: '/flutter-templates/:template*',
        destination: '/flutter_templates/:template/build/web/:template*'
      }
    ]
  },
  async redirects() {
    return []
  },
  output: 'standalone',
  
  // Пропускаем статическую генерацию для проблемной страницы
  skipTrailingSlashRedirect: true
};

module.exports = nextConfig; 