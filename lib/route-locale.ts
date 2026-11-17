import { notFound } from "next/navigation";
import { isLocale } from "./locales";

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function routeLocale(params: LocaleParams["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
