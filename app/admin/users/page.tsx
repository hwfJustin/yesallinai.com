import { PageShell } from "@/components/page-shell";
import { hasDatabaseUrl, prisma } from "@/lib/prisma";

export default async function AdminUsersPage() {
  if (!hasDatabaseUrl()) {
    return <PageShell title="用户管理" eyebrow="Admin" description="请先配置 DATABASE_URL 后查看用户数据。" ><div className="rounded-lg border border-line bg-white p-6 shadow-soft">数据库未配置。</div></PageShell>;
  }
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { wallet: true, _count: { select: { squarePosts: true, comments: true, likes: true } } }
  });
  const rows = users as Array<{
    id: string;
    displayName: string;
    email: string;
    username: string;
    role: string;
    points: number;
    createdAt: Date;
    wallet: { balance: unknown; currency: string } | null;
    _count: { squarePosts: number; comments: number; likes: number };
  }>;

  return (
    <PageShell title="用户管理" eyebrow="Admin" description="查看账号、角色、积分、钱包和社区活跃度。">
      <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-paper text-xs uppercase text-ink/55">
            <tr><th className="px-4 py-3">用户</th><th className="px-4 py-3">角色</th><th className="px-4 py-3">积分</th><th className="px-4 py-3">钱包</th><th className="px-4 py-3">广场活跃</th><th className="px-4 py-3">注册时间</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-4"><div className="font-semibold">{user.displayName}</div><div className="text-xs text-ink/55">{user.email} / @{user.username}</div></td>
                <td className="px-4 py-4">{user.role}</td>
                <td className="px-4 py-4 font-semibold text-brand">{user.points}</td>
                <td className="px-4 py-4">{Number(user.wallet?.balance ?? 0).toFixed(2)} {user.wallet?.currency ?? "YES"}</td>
                <td className="px-4 py-4">{user._count.squarePosts} posts / {user._count.comments} comments / {user._count.likes} likes</td>
                <td className="px-4 py-4">{user.createdAt.toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
