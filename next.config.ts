import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones and other computers on the home Wi-Fi use `npm run dev` at the
  // laptop's network address. Without this, Next.js blocks the page's JavaScript
  // for any address other than localhost, so the mobile menu does nothing.
  // Dev server only: it has no effect on the live site.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
