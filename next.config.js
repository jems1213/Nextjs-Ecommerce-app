/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['res.cloudinary.com', 'tse3.mm.bing.net', 'tse1.mm.bing.net', 'tse4.mm.bing.net', 'tse2.mm.bing.net', 'via.placeholder.com'],
  },
  experimental: {
    appDir: true,
  },
}

module.exports = nextConfig