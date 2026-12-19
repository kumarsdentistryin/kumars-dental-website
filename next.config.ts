import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://scripts.clarity.ms https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://www.google.co.in https://td.doubleclick.net",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https: http: https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://www.google.co.in",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://*.googletagmanager.com https://stats.g.doubleclick.net https://www.google.com https://www.google.co.in https://www.googleadservices.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com https://www.clarity.ms https://*.clarity.ms https://wa.me https://api.whatsapp.com",
      "frame-src 'self' https://www.googletagmanager.com https://td.doubleclick.net https://www.google.com https://maps.google.com https://www.openstreetmap.org",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://wa.me https://api.whatsapp.com",
      "upgrade-insecure-requests",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif|woff|woff2|ttf|otf)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/root-canal-treatment",
        destination: "/treatments/root-canal-treatment",
        permanent: true,
      },
      {
        source: "/dental-implants",
        destination: "/treatments/dental-implants",
        permanent: true,
      },
      {
        source: "/children-dentistry",
        destination: "/treatments/children-dentistry",
        permanent: true,
      },
      {
        source: "/invisalign",
        destination: "/treatments/invisible-aligners",
        permanent: true,
      },
      {
        source: "/aligners",
        destination: "/treatments/invisible-aligners",
        permanent: true,
      },
      {
        source: "/invisible-aligners",
        destination: "/treatments/invisible-aligners",
        permanent: true,
      },
      {
        source: "/braces",
        destination: "/treatments/metal-braces",
        permanent: true,
      },
      {
        source: "/crowns",
        destination: "/treatments/crowns",
        permanent: true,
      },
      {
        source: "/bridges",
        destination: "/treatments/bridges",
        permanent: true,
      },
      {
        source: "/dentures",
        destination: "/treatments/dentures",
        permanent: true,
      },
      {
        source: "/veneers",
        destination: "/treatments/veneers",
        permanent: true,
      },
      {
        source: "/dental-veneers",
        destination: "/treatments/veneers",
        permanent: true,
      },
      {
        source: "/itero",
        destination: "/treatments/itero-3d-scanner",
        permanent: true,
      },
      {
        source: "/itero-3d-scanner",
        destination: "/treatments/itero-3d-scanner",
        permanent: true,
      },
      {
        source: "/smile-designing",
        destination: "/treatments/smile-designing",
        permanent: true,
      },
      {
        source: "/teeth-cleaning",
        destination: "/treatments/teeth-cleaning",
        permanent: true,
      },
      {
        source: "/wisdom-tooth-removal",
        destination: "/treatments/wisdom-tooth-removal",
        permanent: true,
      },
      {
        source: "/laser-dentistry",
        destination: "/treatments/laser-dentistry",
        permanent: true,
      },
      {
        source: "/microscopic-dentistry",
        destination: "/treatments/microscopic-dentistry",
        permanent: true,
      },
      {
        source: "/cosmetic-dentistry",
        destination: "/treatments/cosmetic-dentistry",
        permanent: true,
      },
      {
        source: "/emergency-dentistry",
        destination: "/treatments/emergency-dentistry",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
