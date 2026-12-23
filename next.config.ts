import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// The Next dev client also needs to work when opened via this Mac's LAN IP.
// Trust only private IPv4 addresses currently assigned to this computer.
const localHosts = Object.values(networkInterfaces()).flatMap((entries) =>
  (entries ?? [])
    .filter(
      ({ family, address }) =>
        family === "IPv4" &&
        /^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(address),
    )
    .map(({ address }) => address),
);
const config: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", ...localHosts],
  devIndicators: false,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};
export default config;
