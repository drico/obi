import type { NextConfig } from "next";
import { resolve } from "node:path";

export default async function nextConfig(): Promise<NextConfig> {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (basePath) {
    return {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
    };
  }

  if (process.env.NODE_ENV !== "development") return {};

  const { codeInspectorPlugin } = await import("code-inspector-plugin");
  return {
    turbopack: {
      rules: codeInspectorPlugin({
        bundler: "turbopack",
        editor: "code",
        hotKeys: ["altKey"],
        dev: true,
        injectTo: resolve(process.cwd(), "src/app/layout.tsx"),
      }),
    },
  };
}
