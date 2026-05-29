import { PageShell } from "@/components/page-shell";
import { hasDatabaseUrl, prisma } from "@/lib/prisma";

export default async function AdminLedgerPage() {
  if (!hasDatabaseUrl()) {
    return <PageShell title="积分与钱包流水" eyebrow="Admin" description="请先配置 DATABASE_URL 后查看账本。" ><div className="rounded-lg border border-line bg-white p-6 shadow-soft">数据库未配置。</div></PageShell>;
  }
  const [points, wallet] = await Promise.all([
    prisma.pointsTransaction.findMany({ orderBy: { createdAt: "desc" }, take: 50, include: { user: true } }),
    prisma.walletTransaction.findMany({ orderBy: { createdAt: "desc" }, take: 50, include: { wallet: { include: { user: true } } } })
  ]);
  const pointRows = points as Array<{ id: string; amount: number; description: string; user: { displayName: string } }>;
  const walletRows = wallet as Array<{ id: string; amount: unknown; description: string; wallet: { currency: string; user: { displayName: string } } }>;

  return (
    <PageShell title="积分与钱包流水" eyebrow="Admin" description="查看用户积分奖励、消费以及钱包账单记录。">
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <h2 className="mb-4 text-lg font-semibold">积分流水</h2>
          <div className="grid gap-2">
            {pointRows.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-md bg-paper px-3 py-2 text-sm">
                <span>{item.user.displayName} / {item.description}</span>
                <span className="font-semibold text-brand">{item.amount > 0 ? "+" : ""}{item.amount}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <h2 className="mb-4 text-lg font-semibold">钱包流水</h2>
          <div className="grid gap-2">
            {walletRows.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-md bg-paper px-3 py-2 text-sm">
                <span>{item.wallet.user.displayName} / {item.description}</span>
                <span className="font-semibold text-brand">{Number(item.amount).toFixed(2)} {item.wallet.currency}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
