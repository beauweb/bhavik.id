import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bhavik Panchal — Senior Software Engineer",
    short_name: "BHAVIK.OS",
    description:
      "Senior Software Engineer — enterprise WordPress, AWS & Linux infrastructure, high-performance web systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#050608",
    theme_color: "#050608",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
