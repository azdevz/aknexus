import type { NextConfig } from "next";

const RETIRED_SERVICE_SLUGS = [
  "enterprise-ai-strategy",
  "digital-transformation",
  "project-programme-pmo",
  "technology-advisory",
  "intelligent-automation",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/plans", destination: "/pricing", permanent: true },
      { source: "/services/project-programme-pmo", destination: "/services/project-management", permanent: true },
      ...RETIRED_SERVICE_SLUGS.filter((s) => s !== "project-programme-pmo").map((slug) => ({
        source: `/services/${slug}`,
        destination: "/services",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
