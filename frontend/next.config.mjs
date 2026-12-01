import { fileURLToPath } from "node:url";

const mediaHosts = (process.env.MEDIA_ALLOWED_HOSTS || "")
  .split(",")
  .map((host) => host.trim())
  .filter((host) => /^[a-z0-9.-]+$/i.test(host));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  poweredByHeader: false,
  images: { remotePatterns: mediaHosts.map((hostname) => ({ protocol: "https", hostname })) },
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ] }];
  },
};

export default nextConfig;
