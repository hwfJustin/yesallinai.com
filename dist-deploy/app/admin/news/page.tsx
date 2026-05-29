import { PageShell } from "@/components/page-shell";
import { news } from "@/lib/data";

export default function AdminNewsPage() {
  return (
    <PageShell title="News Management" eyebrow="Admin" description="Create and review articles, model updates, and changelog entries.">
      <div className="mb-5"><button className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">New article</button></div>
      <div className="grid gap-3">
        {news.map((item) => (
          <div key={item.slug} className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="text-sm text-ink/55">{item.tag} / {item.date}</div>
            <div className="mt-2 font-semibold">{item.title}</div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
