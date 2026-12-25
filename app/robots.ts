import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/account/",
        "/api/",
        "/cart",
        "/checkout",
        "/login",
        "/reset-password",
        "/vendor/",
      ],
    },
  };
}
