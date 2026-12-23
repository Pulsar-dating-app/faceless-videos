import type { NextConfig } from "next";
import { AGENDADOR_URL } from "./lib/agendador";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/painel", destination: "/painel.html" },
      { source: "/painel/api", destination: `${AGENDADOR_URL}/functions/v1/painel` },
      {
        source: "/midia/:caminho*",
        destination: `${AGENDADOR_URL}/storage/v1/object/public/videos/:caminho*`,
      },
    ];
  },
  serverExternalPackages: ["ffmpeg-static", "ffprobe-static", "fluent-ffmpeg"],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'yt3.ggpht.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;