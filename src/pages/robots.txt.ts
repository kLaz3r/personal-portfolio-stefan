import type { APIRoute } from "astro";
import { SITE_URL } from "../data/profile";

export const GET: APIRoute = () => {
  const body = `User-Agent: *
Allow: /

Host: ${SITE_URL.replace(/^https?:\/\//, "")}
Sitemap: ${SITE_URL}/sitemap.xml
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
