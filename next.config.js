/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The arcade-era Achievements page was folded into the About page's skills list.
  async redirects() {
    return [{ source: '/achievements', destination: '/about', permanent: true }]
  },
}

module.exports = nextConfig
