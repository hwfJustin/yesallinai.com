import Link from "next/link";
import type { Route } from "next";
import { PageShell } from "@/components/page-shell";
import { BenchmarkHeatmap } from "@/components/benchmark-heatmap";
import { ModelTable } from "@/components/model-table";
import { benchmarks, models, rankBy } from "@/lib/data";
import { ModelAnalytics } from "@/components/model-analytics";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

const boards = [
  ["AI Leaderboards", "score", "Overall model intelligence across tracked signals."],
  ["LLM Leaderboard", "score", "General-purpose language models ranked by composite score."],
  ["Open LLM Leaderboard", "score", "Open-weight and self-hostable models."],
  ["Best AI for Coding", "coding", "Repository, coding challenge, and agentic software tasks."],
  ["Best AI for Math", "math", "Formal and competition-style math performance."],
  ["Best AI for Image Generation", "vision", "Vision and multimodal proxy coverage for image workflows."],
  ["Best AI for Writing", "writing", "Long-form writing, editing, and style control."]
] as const;

function boardHref(title: string): Route {
  return `/leaderboards#${title.toLowerCase().replaceAll(" ", "-")}` as Route;
}

export default async function LeaderboardsPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.leaderboardTitle} eyebrow={t.nav.leaderboards} description={t.pages.leaderboardDescription}>
      <div className="mb-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {boards.map(([title, metric, description]) => (
          <Link key={title} href={boardHref(title)} className="rounded-lg border border-line bg-white p-5 shadow-soft hover:border-brand">
            <div className="font-semibold">{title}</div>
            <p className="mt-2 text-sm leading-6 text-ink/65">{description}</p>
            <div className="mt-4 text-sm font-semibold text-brand">{t.table.score}: {metric}</div>
          </Link>
        ))}
      </div>
      <div className="mb-8">
        <ModelAnalytics models={models} />
      </div>
      <div className="mb-8">
        <BenchmarkHeatmap models={models} benchmarks={benchmarks} />
      </div>
      <ModelTable models={rankBy("score")} />
    </PageShell>
  );
}
