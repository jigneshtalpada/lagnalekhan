import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function createNextConfig(phase: string): NextConfig {
  const devDir = process.env.TURBOPACK ? ".next-dev-turbo" : ".next-dev";
  const distDir =
    process.env.NEXT_DIST_DIR || (phase === PHASE_DEVELOPMENT_SERVER ? devDir : ".next");

  return {
    // Keep Turbopack dev, Webpack dev, and prod build completely isolated so chunks/manifests never clash
    distDir,
    transpilePackages: ["framer-motion", "motion-dom", "motion-utils", "lucide-react"],
    images: {
      formats: ["image/avif", "image/webp"],
      deviceSizes: [375, 390, 430, 640, 750, 860],
      imageSizes: [160, 240, 320, 430],
    },
  };
}
