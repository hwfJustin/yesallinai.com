"use client";

import { useMemo, useState } from "react";
import { BarChart3, Heart, MapPin, MessageCircle, Repeat2, Send, Sparkles, TrendingUp, UserRound } from "lucide-react";
import { createSquareComment, createSquarePost, createSquareRepost, toggleSquareLike } from "@/app/actions/square";
import { cn } from "@/lib/utils";

type FeedPost = {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  location: string;
  distance: string;
  time: string;
  topic: string;
  body: string;
  sentiment: string;
  liked: boolean;
  likes: number;
  commentsCount: number;
  reposts: number;
  comments: Array<{ id: string; author: string; body: string; createdAt: string }>;
};

type Topic = { name: string; posts: number };

const tabs = ["推荐", "附近", "关注", "模型动态"] as const;

export function YesSquare({ posts, topics, signedIn }: { posts: FeedPost[]; topics: Topic[]; signedIn: boolean }) {
  const [active, setActive] = useState<(typeof tabs)[number]>("推荐");

  const filteredPosts = useMemo(() => {
    if (active === "附近") return posts.filter((post) => post.distance.includes("km") || post.distance.includes("local") || post.distance.includes("near"));
    if (active === "模型动态") return posts.filter((post) => post.topic !== "#Routing");
    return posts;
  }, [active, posts]);

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[220px_1fr_300px] lg:px-8">
      <aside className="hidden lg:block">
        <div className="sticky top-24 grid gap-2 rounded-lg border border-line bg-white p-3 shadow-soft">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActive(tab)} className={cn("rounded-md px-3 py-2 text-left text-sm font-semibold hover:bg-paper", active === tab && "bg-ink text-white")}>
              {tab}
            </button>
          ))}
        </div>
      </aside>

      <section className="grid gap-4">
        <form action={createSquarePost} className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={20} className="text-brand" />
            <div>
              <h1 className="text-2xl font-semibold">Yes广场</h1>
              <p className="text-sm text-ink/60">发布 AI 模型动态、交易观点、评测心得和本地社区讨论。</p>
            </div>
          </div>
          <textarea
            name="body"
            rows={4}
            maxLength={500}
            disabled={!signedIn}
            placeholder={signedIn ? "分享你对模型、榜单、价格、路由策略或 AI 产品的看法..." : "登录后发布 Yes广场动态"}
            className="w-full resize-none rounded-md border border-line bg-paper p-3 text-sm outline-none focus:border-brand disabled:opacity-60"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-ink/55">
              <MapPin size={16} /> 使用大致位置，不展示精确坐标
            </div>
            <button disabled={!signedIn} className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-60">
              <Send size={16} /> 发布
            </button>
          </div>
        </form>

        <div className="flex gap-2 overflow-x-auto lg:hidden">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActive(tab)} className={cn("shrink-0 rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold", active === tab && "bg-ink text-white")}>
              {tab}
            </button>
          ))}
        </div>

        {filteredPosts.length ? filteredPosts.map((post) => <PostCard key={post.id} post={post} signedIn={signedIn} />) : (
          <div className="rounded-lg border border-line bg-white p-8 text-center text-sm text-ink/60 shadow-soft">暂无广场动态，登录后发布第一条内容。</div>
        )}
      </section>

      <aside className="grid content-start gap-4">
        <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <div className="mb-3 flex items-center gap-2 font-semibold">
            <TrendingUp size={18} className="text-coral" /> 热门话题
          </div>
          <div className="grid gap-2">
            {(topics.length ? topics : ["#GPT4o", "#Claude", "#OpenModels", "#Routing", "#Benchmarks", "#Agents"].map((name, index) => ({ name, posts: 128 - index * 13 }))).map((topic) => (
              <div key={topic.name} className="flex items-center justify-between rounded-md bg-paper px-3 py-2 text-sm">
                <span className="font-semibold text-brand">{topic.name}</span>
                <span className="text-ink/50">{topic.posts.toLocaleString()} posts</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <div className="mb-3 flex items-center gap-2 font-semibold">
            <BarChart3 size={18} className="text-brand" /> 广场指数
          </div>
          <div className="grid gap-3 text-sm">
            <Metric label="今日互动" value={`${posts.reduce((sum, post) => sum + post.likes + post.commentsCount + post.reposts, 0).toLocaleString()}`} />
            <Metric label="动态数量" value={posts.length.toLocaleString()} />
            <Metric label="热门模型" value={topics[0]?.name ?? "#Claude"} />
          </div>
        </div>
        <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
          <div className="mb-3 flex items-center gap-2 font-semibold">
            <UserRound size={18} className="text-plum" /> 创作者工具
          </div>
          <p className="text-sm leading-6 text-ink/65">已支持账号、真实发帖、评论、点赞、转发、积分奖励；后续可接举报、审核和创作者排行榜。</p>
        </div>
      </aside>
    </div>
  );
}

function PostCard({ post, signedIn }: { post: FeedPost; signedIn: boolean }) {
  return (
    <article className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <div className="flex gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand text-sm font-semibold text-white">{post.avatar}</div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold">{post.author}</span>
            <span className="text-sm text-ink/50">{post.handle}</span>
            <span className="text-sm text-ink/40">· {post.time}</span>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink/55">
            <MapPin size={14} /> {post.location} / {post.distance}
            <span className={cn("rounded px-2 py-0.5 font-semibold", post.sentiment === "bullish" ? "bg-emerald-50 text-emerald-700" : post.sentiment === "watch" ? "bg-orange-50 text-orange-700" : "bg-paper text-ink/60")}>
              {post.sentiment}
            </span>
            <span className="rounded bg-paper px-2 py-0.5 font-semibold text-brand">{post.topic}</span>
          </div>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-ink/80">{post.body}</p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink/60">
            <form action={toggleSquareLike}>
              <input type="hidden" name="postId" value={post.id} />
              <button disabled={!signedIn} className={cn("inline-flex items-center gap-1 hover:text-coral disabled:opacity-50", post.liked && "text-coral")}>
                <Heart size={17} fill={post.liked ? "currentColor" : "none"} /> {post.likes}
              </button>
            </form>
            <span className="inline-flex items-center gap-1">
              <MessageCircle size={17} /> {post.commentsCount}
            </span>
            <form action={createSquareRepost}>
              <input type="hidden" name="postId" value={post.id} />
              <button disabled={!signedIn} className="inline-flex items-center gap-1 hover:text-brand disabled:opacity-50">
                <Repeat2 size={17} /> {post.reposts}
              </button>
            </form>
          </div>
          <div className="mt-4 grid gap-2">
            {post.comments.map((item) => (
              <div key={item.id} className="rounded-md bg-paper px-3 py-2 text-sm text-ink/70">
                <span className="font-semibold">{item.author}: </span>{item.body}
              </div>
            ))}
            <form action={createSquareComment} className="flex gap-2">
              <input type="hidden" name="postId" value={post.id} />
              <input name="body" disabled={!signedIn} placeholder={signedIn ? "写评论..." : "登录后评论"} className="min-w-0 flex-1 rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-brand disabled:opacity-60" />
              <button disabled={!signedIn} className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold disabled:opacity-50">
                评论
              </button>
            </form>
          </div>
        </div>
      </div>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-md bg-paper px-3 py-2">
      <span className="text-ink/60">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
