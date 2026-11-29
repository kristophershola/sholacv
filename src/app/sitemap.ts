import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://wildwoodwedding.vercel.app";
  return [
    { url: `${baseUrl}/` },
    { url: `${baseUrl}/404` },
  ];
}
