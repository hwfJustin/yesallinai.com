import { prisma } from "@/lib/prisma";

type SquareFeedRow = {
  id: string;
  body: string;
  sentiment: string;
  locationLabel: string | null;
  approximateArea: string | null;
  createdAt: Date;
  author: { id: string; username: string; displayName: string; avatar: string | null; location: string | null };
  topic: { name: string } | null;
  comments: Array<{ id: string; body: string; createdAt: Date; author: { username: string; displayName: string } }>;
  likes?: Array<{ id: string }>;
  _count: { likes: number; comments: number; reposts: number };
};

export async function getSquareFeed(currentUserId?: string | null) {
  const posts = await prisma.squarePost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 30,
    include: {
      author: { select: { id: true, username: true, displayName: true, avatar: true, location: true } },
      topic: true,
      comments: {
        orderBy: { createdAt: "asc" },
        include: { author: { select: { username: true, displayName: true } } }
      },
      likes: currentUserId ? { where: { userId: currentUserId }, select: { id: true } } : false,
      _count: { select: { likes: true, comments: true, reposts: true } }
    }
  }) as SquareFeedRow[];

  return posts.map((post) => ({
    id: post.id,
    authorId: post.author.id,
    author: post.author.displayName,
    handle: `@${post.author.username}`,
    avatar: post.author.avatar ?? initials(post.author.displayName),
    location: post.locationLabel ?? post.author.location ?? "未知位置",
    distance: post.approximateArea ?? "nearby",
    time: relativeTime(post.createdAt),
    topic: post.topic?.name ?? "#AI",
    body: post.body,
    sentiment: post.sentiment,
    liked: Boolean(post.likes?.length),
    likes: post._count.likes,
    commentsCount: post._count.comments,
    reposts: post._count.reposts,
    comments: post.comments.slice(-3).map((comment) => ({
      id: comment.id,
      author: comment.author.displayName,
      body: comment.body,
      createdAt: comment.createdAt.toISOString()
    }))
  }));
}

export async function getSquareTopics() {
  const topics = await prisma.squareTopic.findMany({
    orderBy: { posts: { _count: "desc" } },
    take: 10,
    include: { _count: { select: { posts: true } } }
  }) as Array<{ name: string; _count: { posts: number } }>;
  return topics.map((topic) => ({ name: topic.name, posts: topic._count.posts }));
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function relativeTime(date: Date) {
  const diff = Math.max(1, Math.round((Date.now() - date.getTime()) / 60000));
  if (diff < 60) return `${diff} min`;
  if (diff < 1440) return `${Math.round(diff / 60)} h`;
  return `${Math.round(diff / 1440)} d`;
}
