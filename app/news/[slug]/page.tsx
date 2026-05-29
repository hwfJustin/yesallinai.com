import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { news } from "@/lib/data";

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = news.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <PageShell title={item.title} eyebrow={`${item.tag} / ${item.date}`} description={item.excerpt}>
      <article className="max-w-3xl rounded-lg border border-line bg-white p-6 leading-7 text-ink/72 shadow-soft">
        <p>
          This editorial entry is managed from the YesAllInAI admin console. Production articles can attach source links, affected models,
          ranking changes, and benchmark snapshots so readers can inspect the data behind each claim.
        </p>
        <p className="mt-4">
          The current MVP ships with structured article pages and sample content. The crawler and admin workflow can publish normalized
          model updates after review.
        </p>
      </article>
    </PageShell>
  );
}
