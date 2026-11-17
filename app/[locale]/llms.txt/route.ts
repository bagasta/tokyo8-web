import { generateLlmsTxt } from "@/lib/llms";
import { routeLocale, type LocaleParams } from "@/lib/route-locale";

export async function GET(_request: Request, { params }: LocaleParams) {
  const locale = await routeLocale(params);
  return new Response(generateLlmsTxt(locale), {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Language": locale,
    },
  });
}
