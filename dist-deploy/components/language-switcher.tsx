"use client";

import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";
import { localeFromPathname, localeNames, locales, withLocale, type Locale } from "@/lib/i18n";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const current = localeFromPathname(pathname);

  return (
    <label className="flex items-center gap-2 rounded-md border border-line bg-white px-2 py-1.5 text-sm">
      <Languages size={16} className="text-ink/60" />
      <select
        className="bg-transparent text-sm font-semibold outline-none"
        value={current}
        aria-label="Language"
        onChange={(event) => {
          window.location.href = withLocale(pathname, event.target.value as Locale);
        }}
      >
        {locales.map((locale) => (
          <option key={locale} value={locale}>
            {localeNames[locale]}
          </option>
        ))}
      </select>
    </label>
  );
}
