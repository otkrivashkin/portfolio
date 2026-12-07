import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server output for the production Docker image
  output: "standalone",
  // The npm workspace root is one level up; needed to trace dependencies
  outputFileTracingRoot: path.join(__dirname, ".."),
};

export default nextConfig;
