/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export — generates a fully static site ready for any hosting
  output: 'export',
  // Output directory (default is .next, we use "out" for clarity)
  distDir: 'out',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Required for static export — Next.js Image Optimization needs a server
    unoptimized: true,
  },
}

export default nextConfig
