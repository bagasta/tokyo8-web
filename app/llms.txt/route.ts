import { generateLlmsTxt } from "@/lib/llms";

export function GET() {
  return new Response(generateLlmsTxt(), {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Language": "id",
    },
  });
}
