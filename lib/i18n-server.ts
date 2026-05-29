import "server-only";
import { headers } from "next/headers";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers();
  const locale = headerStore.get("x-locale");
  const candidate = locale ?? undefined;
  if (isLocale(candidate)) return candidate;
  return defaultLocale;
}
