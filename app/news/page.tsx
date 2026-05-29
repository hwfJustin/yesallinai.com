import Link from "next/link";
import type { Route } from "next";
import { PageShell } from "@/components/page-shell";
import { news } from "@/lib/data";
import { getDictionary, withLocale } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export default async function NewsPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const href = (path: Route) => withLocale(path, locale) as Route;

  return (
    <PageShell title={t.pages.newsTitle} eyebrow={t.nav.news} description={t.pages.newsDescription}>
      <div className="grid gap-4">
        {news.map((item) => (
          <Link key={item.slug} href={href(`/news/${item.slug}` as Route)} className="rounded-lg border border-line bg-white p-6 shadow-soft hover:border-brand">
            <div className="flex flex-wrap items-center gap-3 text-sm text-ink/55">
              <span className="rounded bg-paper px-2 py-1 font-semibold text-brand">{item.tag}</span>
              <time>{item.date}</time>
            </div>
            <h2 className="mt-3 text-xl font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/65">{item.excerpt}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
