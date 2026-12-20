import { MetadataRoute } from "next";
import { PUBLIC_TITLE } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `Saikiran Nannapaneni — ${PUBLIC_TITLE}`,
    short_name: "Saikiran N.",
    description: `Personal portfolio of Saikiran Nannapaneni. ${PUBLIC_TITLE}.`,
    start_url: "/",
    display: "standalone",
    background_color: "#07080a",
    theme_color: "#c93a2a",
    icons: [
      {
        src: "/md-red-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
