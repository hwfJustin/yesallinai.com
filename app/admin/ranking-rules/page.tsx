import { PageShell } from "@/components/page-shell";

const rules = [
  ["Reasoning", 24],
  ["Coding", 22],
  ["Math", 15],
  ["Writing", 12],
  ["Arena", 15],
  ["Latency", 6],
  ["Price", 6]
];

export default function RankingRulesPage() {
  return (
    <PageShell title="Ranking Rules" eyebrow="Admin" description="Configure the composite leaderboard formula used across the site.">
      <div className="rounded-lg border border-line bg-white p-6 shadow-soft">
        <div className="grid gap-5">
          {rules.map(([label, value]) => (
            <label key={label as string} className="grid gap-2">
              <div className="flex justify-between text-sm font-semibold"><span>{label as string}</span><span>{value}%</span></div>
              <input type="range" min="0" max="40" defaultValue={value as number} className="w-full accent-[#126c63]" />
            </label>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
