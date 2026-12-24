import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained build: the server runs it as is, without installing packages.
  output: "standalone",
  images: {
    domains: ["res.cloudinary.com", "images.unsplash.com"], // Add Cloudinary to the list of allowed domains
  },
};

export default nextConfig;
