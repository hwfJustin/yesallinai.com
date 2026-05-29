import { PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export default async function CommunityPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.communityTitle} eyebrow="Contribute" description={t.pages.communityDescription}>
      <div className="rounded-lg border border-line bg-white p-6 shadow-soft">
        <p className="max-w-3xl leading-7 text-ink/68">
          Community submissions enter the review queue before publication. The admin console can attach source URLs, raw snapshots, and reviewer notes to every change.
        </p>
      </div>
    </PageShell>
  );
}
