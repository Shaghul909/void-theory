/** @type {import('next').NextConfig} */
const nextConfig = {

  async rewrites() {
    // beforeFiles rewrites run before middleware checks the destination path
    return {
      beforeFiles: [
        {
          source: "/backstage/entry",
          destination: "/admin/login",
        },
        {
          source: "/backstage/:path*",
          destination: "/admin/:path*",
        },
      ],
    };
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://*.supabase.co",
              `connect-src 'self' https://*.supabase.co wss://*.supabase.co`,
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
      {
        // No caching on admin routes
        source: "/admin(.*)",
        headers: [
          { key: "Cache-Control", value: "no-store, no-cache, must-revalidate" },
        ],
      },
      {
        // No indexing on transactional pages
        source: "/(checkout|order-confirmation|track-order|your-cart|wishlist|account)(.*)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
