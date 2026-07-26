/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'], // allowed domains
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com', // for Vercel blob storage
      },
      {
        protocol: 'https',
        hostname: '**', // allows any hostname (optional, can be removed if too broad)
      },
    ],
  },
};

module.exports = nextConfig;
