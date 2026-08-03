import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Default 1mb is too small for photo uploads in the admin editor.
      bodySizeLimit: "10mb",
    },
  },
};

export default nextConfig;
