import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Keeps Next from treating ~/package-lock.json as the monorepo root
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;
