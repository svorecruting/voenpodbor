/** @type {import('next').NextConfig} */
const nextConfig = {
  // Node.js runtime (next start) — required so the admin can write
  // content.json and upload images to disk on the server (Beget).
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // Images are served from /public/uploads as plain files.
    unoptimized: true,
  },
}

export default nextConfig
