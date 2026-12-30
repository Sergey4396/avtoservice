import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт — как в familyplans и budget: готовый сайт можно
  // выложить на любой хостинг (Timeweb, Beget, reg.ru, GitHub Pages).
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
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
