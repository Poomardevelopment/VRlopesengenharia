import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite validar o build em um diretório alternativo quando o servidor de
  // desenvolvimento está mantendo o .next aberto no Windows.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  experimental: {
    // Mantém as Server Actions limitadas; o upload de arquivos usa a rota
    // HTTP /api/admin/upload e aplica o limite de 8 MB por arquivo.
    serverActions: {
      bodySizeLimit: "16mb",
    },
  },
};

export default nextConfig;
