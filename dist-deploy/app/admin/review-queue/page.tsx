import { PageShell } from "@/components/page-shell";

const reviews = [
  ["price-change-openrouter-gpt-4o", "Pricing update", "GPT-4o", "pending"],
  ["new-model-provider-docs", "New model candidate", "Mistral Large 2", "pending"],
  ["arena-score-refresh", "Arena ranking movement", "Claude 3.5 Sonnet", "needs source"]
];

export default function ReviewQueuePage() {
  return (
    <PageShell title="Review Queue" eyebrow="Admin" description="Approve normalized crawler output before publishing it to public leaderboards.">
      <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-paper text-xs uppercase text-ink/55">
            <tr><th className="px-4 py-3">Change</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Entity</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Action</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {reviews.map(([id, type, entity, status]) => (
              <tr key={id}><td className="px-4 py-4 font-mono text-xs">{id}</td><td className="px-4 py-4">{type}</td><td className="px-4 py-4">{entity}</td><td className="px-4 py-4">{status}</td><td className="px-4 py-4"><button className="rounded-md border border-line px-3 py-1 text-xs font-semibold">Review</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
