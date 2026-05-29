import { Search } from "lucide-react";
import Link from "next/link";
import type { Route } from "next";
import { PageShell } from "@/components/page-shell";
import { models } from "@/lib/data";
import { getDictionary, withLocale } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export default async function SearchPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const href = (path: Route) => withLocale(path, locale) as Route;

  return (
    <PageShell title={t.pages.searchTitle} eyebrow={t.nav.search} description={t.pages.searchDescription}>
      <div className="mb-6 flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-3 shadow-soft">
        <Search size={18} className="text-ink/50" />
        <input className="w-full bg-transparent outline-none" placeholder="Search YesAllInAI" />
      </div>
      <div className="grid gap-3">
        {models.map((model) => (
          <Link key={model.id} href={href(`/models/${model.id}` as Route)} className="rounded-lg border border-line bg-white p-4 hover:border-brand">
            <div className="font-semibold">{model.name}</div>
            <div className="mt-1 text-sm text-ink/60">{model.provider} / {model.type}</div>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
