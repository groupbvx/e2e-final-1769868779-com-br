/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'painel.bvx.my.srv.br',
      },
      {
        protocol: 'https',
        hostname: '**.unsplash.com',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/content/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL}/api/content/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
