import type { NextConfig } from "next";

// Browser protections on every page: no embedding in other sites, no MIME guessing, HTTPS only.
const SECURITY_HEADERS = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  // El indicador flotante de Next (círculo "N") solo aparece en dev — se
  // desactiva para que las capturas a 375px del revisor-visual no lo
  // confundan con un control real de la app.
  devIndicators: false,
};

export default nextConfig;
