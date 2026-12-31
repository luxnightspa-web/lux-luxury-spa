import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // plain HTML/CSS/JS in ./out, works on Hostinger, Nginx or Vercel
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
