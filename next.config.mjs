/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // The liquid-glass redesign is a standalone page in public/; serve it at the root.
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/liquid.html' }] }
  },
}

export default nextConfig