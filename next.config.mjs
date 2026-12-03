/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed categories — keep old links working.
  async redirects() {
    return [
      { source: "/products/event-management-equipment", destination: "/products/stage-event-structures", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
