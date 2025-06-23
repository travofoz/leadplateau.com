/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      '*.svg': ['@svgr/webpack'],
    },
  },
}

module.exports = nextConfig