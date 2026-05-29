import Link from "next/link";
import type { Route } from "next";
import { ArrowRight, Heart, MapPin, MessageCircle, Repeat2, Sparkles, TrendingUp } from "lucide-react";

const posts = [
  {
    author: "Mira Chen",
    location: "Shanghai / 2.4 km",
    topic: "#Claude",
    body: "Claude 3.5 Sonnet still feels strongest for refactoring large repos. The gap is fewer correction loops.",
    likes: 248,
    comments: 2,
    reposts: 32
  },
  {
    author: "Lucas AI Ops",
    location: "Singapore / nearby region",
    topic: "#Routing",
    body: "We are routing short extraction jobs to lower-cost open models, then escalating uncertain outputs.",
    likes: 188,
    comments: 2,
    reposts: 41
  },
  {
    author: "Yuki Tanaka",
    location: "Tokyo / local feed",
    topic: "#OpenModels",
    body: "Open-weight coding models are becoming good enough for private internal agents.",
    likes: 96,
    comments: 1,
    reposts: 15
  }
];

export function SquarePreview({ href }: { href: Route }) {
  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-md bg-paper px-3 py-1 text-sm font-semibold text-brand">
            <Sparkles size={16} /> Yes广场
          </div>
          <h2 className="text-2xl font-semibold">社区正在讨论的 AI 模型动态</h2>
          <p className="mt-1 text-sm text-ink/60">查看附近用户、创作者和 AI 团队分享的模型观点、路由策略、评测心得。</p>
        </div>
        <Link href={href} className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white">
          进入 Yes广场 <ArrowRight size={16} />
        </Link>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
        <div className="grid gap-3">
          {posts.map((post) => (
            <Link key={`${post.author}-${post.topic}`} href={href} className="rounded-lg border border-line bg-paper p-4 hover:border-brand hover:bg-white">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-semibold">{post.author}</span>
                <span className="text-ink/45">·</span>
                <span className="inline-flex items-center gap-1 text-ink/55"><MapPin size={14} /> {post.location}</span>
                <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold text-brand">{post.topic}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-ink/75">{post.body}</p>
              <div className="mt-3 flex gap-4 text-sm text-ink/55">
                <span className="inline-flex items-center gap-1"><Heart size={15} /> {post.likes}</span>
                <span className="inline-flex items-center gap-1"><MessageCircle size={15} /> {post.comments}</span>
                <span className="inline-flex items-center gap-1"><Repeat2 size={15} /> {post.reposts}</span>
              </div>
            </Link>
          ))}
        </div>
        <aside className="grid content-start gap-3">
          <div className="rounded-lg border border-line bg-paper p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold">
              <TrendingUp size={18} className="text-coral" /> 热门话题
            </div>
            {["#Claude", "#Routing", "#OpenModels", "#Benchmarks"].map((topic) => (
              <Link key={topic} href={href} className="mb-2 flex items-center justify-between rounded-md bg-white px-3 py-2 text-sm last:mb-0">
                <span className="font-semibold text-brand">{topic}</span>
                <span className="text-ink/45">热议</span>
              </Link>
            ))}
          </div>
          <Link href={href} className="rounded-lg border border-line bg-ink p-4 text-white">
            <div className="font-semibold">发布你的模型观点</div>
            <p className="mt-2 text-sm leading-6 text-white/70">支持发动态、评论、点赞、转发和大致位置展示。</p>
          </Link>
        </aside>
      </div>
    </section>
  );
}
