import Link from "next/link";
import { Activity, Database, FileText, Play, Settings, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Route } from "next";
import { PageShell } from "@/components/page-shell";
import { benchmarks, models, news } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

const modules: Array<[string, Route, string, LucideIcon]> = [
  ["Models", "/admin/models", "Manage providers, model cards, pricing, context, and capability tags.", Database],
  ["Benchmarks", "/admin/benchmarks", "Review benchmark scores, sources, and freshness.", Activity],
  ["Crawler", "/admin/crawler", "Run source adapters, inspect logs, and approve normalized changes.", Play],
  ["Ranking rules", "/admin/ranking-rules", "Tune leaderboard weights and scoring formulas.", Settings],
  ["News", "/admin/news", "Publish model launches, analysis, and benchmark notes.", FileText],
  ["Review queue", "/admin/review-queue", "Approve raw snapshots before they affect public pages.", ShieldCheck],
  ["Users", "/admin/users", "Manage accounts, roles, points, and wallet status.", Database],
  ["Square content", "/admin/square", "Moderate Yes Square posts, comments, likes, and reposts.", FileText],
  ["Ledger", "/admin/ledger", "Inspect points and wallet transaction records.", Activity]
];

export default async function AdminPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.admin.title} eyebrow={t.nav.admin} description={t.admin.description}>
      <div className="mb-8 grid metric-grid gap-3">
        {[
          ["Models", models.length],
          ["Benchmarks", benchmarks.length],
          ["Articles", news.length],
          ["Pending reviews", 12]
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="text-3xl font-semibold">{value}</div>
            <div className="mt-1 text-sm text-ink/60">{label as string}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {modules.map(([title, href, body, Icon]) => (
          <Link key={title} href={href} className="rounded-lg border border-line bg-white p-6 shadow-soft hover:border-brand">
            <Icon size={22} className="text-brand" />
            <div className="mt-4 font-semibold">{title}</div>
            <p className="mt-2 text-sm leading-6 text-ink/65">{body}</p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
