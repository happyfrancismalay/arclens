/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'd32dm0rphc51dk.cloudfront.net' },
      { protocol: 'https', hostname: '**.artsy.net' },
    ],
  },
};

module.exports = nextConfig;
