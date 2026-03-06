import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  reactCompiler: true,


  async rewrites() {
    const laravelBaseUrl = process.env.LARAVEL_API_URL || "http://localhost:8080"

    return [
      {
        source: "/api/:path*",
        destination: `${laravelBaseUrl}/api/:path*`,
      },
    ]
  },
}

export default nextConfig;
