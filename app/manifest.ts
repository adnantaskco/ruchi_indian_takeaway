import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ruchi Blackpool — Indian Takeaway",
    short_name: "Ruchi Blackpool",
    description:
      "British Bangladeshi & Indian takeaway at 303-305 Squires Gate Lane, Blackpool, FY4 3RG.",
    start_url: "/",
    display: "standalone",
    background_color: "#12100e",
    theme_color: "#12100e",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        src: "/images/ruchi/footer-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
