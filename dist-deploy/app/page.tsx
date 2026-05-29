import Link from "next/link";
import { Activity, ArrowRight, Database, GitCompare, ShieldCheck, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Route } from "next";
import { BenchmarkTable } from "@/components/benchmark-table";
import { BenchmarkHeatmap } from "@/components/benchmark-heatmap";
import { ModelAnalytics } from "@/components/model-analytics";
import { ModelTable } from "@/components/model-table";
import { SquarePreview } from "@/components/square-preview";
import { benchmarks, models, rankBy } from "@/lib/data";
import { getDictionary, withLocale } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

const featureLinks: Array<[string, string, Route, LucideIcon]> = [
  ["Admin console", "Curate models, sources, scores, and ranking weights.", "/admin", Database],
  ["API docs", "Serve public model, benchmark, and leaderboard data.", "/api-docs", Activity],
  ["Services", "Offer model audits, eval setup, and routing analysis.", "/services", ShieldCheck],
  ["Yes Square", "Community feed for AI model updates, local opinions, comments, likes, and reposts.", "/square", Sparkles]
];

export default async function Home() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const localize = (path: Route) => withLocale(path, locale) as Route;
  const ranked = rankBy("score");
  const stats = [
    [t.nav.models, models.length.toString()],
    [t.nav.benchmarks, benchmarks.length.toString()],
    [t.footer.data, "7"],
    [t.common.dataPipeline, "Manual + cron"]
  ];

  return (
    <div>
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-md border border-line bg-paper px-3 py-1 text-sm font-semibold text-brand">
              <Sparkles size={16} /> {t.common.independent}
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              {t.pages.homeTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/68">
              {t.pages.homeDescription}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={localize("/leaderboards")} className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white">
                {t.common.viewLeaderboards} <ArrowRight size={16} />
              </Link>
              <Link href={localize("/compare")} className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-3 text-sm font-semibold">
                {t.common.compareModels} <GitCompare size={16} />
              </Link>
            </div>
          </div>
          <div className="grid content-start gap-4">
            <div className="grid metric-grid gap-3">
              {stats.map(([label, value]) => (
                <div key={label} className="rounded-lg border border-line bg-paper p-4">
                  <div className="text-2xl font-semibold">{value}</div>
                  <div className="mt-1 text-sm text-ink/60">{label}</div>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-line bg-paper p-5">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck size={18} className="text-brand" /> {t.common.dataPipeline}
              </div>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                {t.common.sourcePipeline}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ModelAnalytics
          models={models}
          labels={{
            title: locale === "en" ? "Model analytics" : "模型可视化分析",
            subtitle: locale === "en" ? "Visual signals across quality, cost, latency, context, and provider coverage." : "用图表查看质量、成本、延迟、上下文和供应商覆盖情况。",
            capability: locale === "en" ? "Capability profile" : "能力画像",
            priceSpeed: locale === "en" ? "Price vs speed" : "价格 / 速度",
            context: locale === "en" ? "Context window" : "上下文窗口",
            provider: locale === "en" ? "Provider mix" : "供应商分布",
            value: locale === "en" ? "Value index" : "性价比指数"
          }}
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">LLM {t.nav.leaderboards}</h2>
            <p className="mt-1 text-sm text-ink/60">{t.pages.compositeScore}</p>
          </div>
          <Link href={localize("/models")} className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold">
            {t.common.allModels} <ArrowRight size={16} />
          </Link>
        </div>
        <ModelTable models={ranked} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center gap-2">
          <Activity size={20} className="text-coral" />
          <h2 className="text-2xl font-semibold">{t.pages.benchmarkCoverage}</h2>
        </div>
        <BenchmarkTable benchmarks={benchmarks.slice(0, 6)} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <BenchmarkHeatmap models={models} benchmarks={benchmarks} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <SquarePreview href={localize("/square")} />
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          {featureLinks.map(([title, body, href, Icon]) => (
            <Link key={title} href={localize(href)} className="rounded-lg border border-line bg-paper p-5 hover:bg-white">
              <Icon size={20} className="text-brand" />
              <div className="mt-3 font-semibold">{title}</div>
              <p className="mt-2 text-sm leading-6 text-ink/65">{body}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
