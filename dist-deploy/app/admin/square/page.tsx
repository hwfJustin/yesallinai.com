import { PageShell } from "@/components/page-shell";
import { hasDatabaseUrl, prisma } from "@/lib/prisma";

export default async function AdminSquarePage() {
  if (!hasDatabaseUrl()) {
    return <PageShell title="Yes广场内容管理" eyebrow="Admin" description="请先配置 DATABASE_URL 后查看广场内容。" ><div className="rounded-lg border border-line bg-white p-6 shadow-soft">数据库未配置。</div></PageShell>;
  }
  const posts = await prisma.squarePost.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { author: true, topic: true, _count: { select: { likes: true, comments: true, reposts: true } } }
  });
  const rows = posts as Array<{
    id: string;
    body: string;
    locationLabel: string | null;
    published: boolean;
    flagged: boolean;
    createdAt: Date;
    author: { displayName: string; username: string };
    topic: { name: string } | null;
    _count: { likes: number; comments: number; reposts: number };
  }>;

  return (
    <PageShell title="Yes广场内容管理" eyebrow="Admin" description="审核动态、话题、评论和互动数据。">
      <div className="grid gap-3">
        {rows.map((post) => (
          <div key={post.id} className="rounded-lg border border-line bg-white p-5 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-semibold">{post.author.displayName} <span className="text-sm text-ink/50">@{post.author.username}</span></div>
                <div className="mt-1 text-xs text-ink/55">{post.topic?.name ?? "#AI"} / {post.locationLabel ?? "unknown"} / {post.createdAt.toLocaleString()}</div>
              </div>
              <div className="text-sm text-ink/60">{post._count.likes} likes / {post._count.comments} comments / {post._count.reposts} reposts</div>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink/75">{post.body}</p>
            <div className="mt-3 flex gap-2 text-xs">
              <span className="rounded bg-paper px-2 py-1">published: {String(post.published)}</span>
              <span className="rounded bg-paper px-2 py-1">flagged: {String(post.flagged)}</span>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
