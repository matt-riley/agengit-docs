import type { APIRoute } from "astro";
import films from "../../films.json";

// Old shared /vhs/*.mp4 links (including ?v3) follow the current immutable release.
export const GET: APIRoute = ({ params, redirect }) => {
  const match = /^([a-z]+)\.mp4$/.exec(params.file ?? "");
  if (!match || !Object.hasOwn(films, match[1])) return new Response(null, { status: 404 });
  return redirect(films[match[1] as keyof typeof films].url, 302);
};
export const HEAD = GET;
