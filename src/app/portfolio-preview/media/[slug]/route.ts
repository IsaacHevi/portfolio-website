import { readFile } from "node:fs/promises";
import { join } from "node:path";

const slugs = new Set(["supportbridge", "project-phoenix", "flowledger"]);
const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow, noarchive" };

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404, headers });

  const { slug } = await params;
  if (!slugs.has(slug)) return new Response(null, { status: 404, headers });

  try {
    const file = await readFile(join(process.cwd(), "src", "preview", "assets", `${slug}.webp`));
    return new Response(new Uint8Array(file), { headers: { ...headers, "Content-Type": "image/webp" } });
  } catch {
    return new Response(null, { status: 404, headers });
  }
}
