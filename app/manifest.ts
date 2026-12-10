import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "લગ્નલેખન • lagnalekhan.in",
    short_name: "લગ્નલેખન",
    description: "શાહી ગુજરાતી ડિજિટલ લગ્ન કંકોત્રી — lagnalekhan.in",
    start_url: "/",
    display: "standalone",
    background_color: "#5A0F1E",
    theme_color: "#5A0F1E",
    orientation: "portrait",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
