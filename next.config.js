/** @type {import('next').NextConfig} */
const nextConfig = {
  // Texas Is Growing (/fueling-growth) was merged into Quality of Life, and the
  // /draft review page became the new /quality. Send old links to /quality.
  async redirects() {
    return [
      { source: '/fueling-growth', destination: '/quality', permanent: true },
      { source: '/draft', destination: '/quality', permanent: true },
    ];
  },
};

module.exports = nextConfig
