import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // firebase-admin ships native/optional deps that should stay out of the bundle.
  serverExternalPackages: ["firebase-admin"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Set by `next upgrade --agent=security` (16.4.2 → 16.4.6).
    agentUpgrade: "security",
  },
};

export default nextConfig;
