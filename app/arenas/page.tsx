import { Trophy } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { arenas } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export default async function ArenasPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.arenasTitle} eyebrow={t.nav.arenas} description={t.pages.arenasDescription}>
      <div className="grid gap-4 md:grid-cols-2">
        {arenas.map((arena) => (
          <div key={arena.slug} className="rounded-lg border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-brand">
              <Trophy size={20} />
              <span className="font-semibold">{arena.name}</span>
            </div>
            <div className="mt-5 text-3xl font-semibold">{arena.leader}</div>
            <div className="mt-3 flex gap-5 text-sm text-ink/60">
              <span>{arena.score} Elo</span>
              <span>{arena.votes.toLocaleString()} votes</span>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
