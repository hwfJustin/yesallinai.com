import { YesSquare } from "@/components/yes-square";
import { getCurrentUser } from "@/lib/auth";
import { getSquareFeed, getSquareTopics } from "@/lib/square";
import { hasDatabaseUrl } from "@/lib/prisma";

export default async function SquarePage() {
  if (!hasDatabaseUrl()) return <YesSquare posts={[]} topics={[]} signedIn={false} />;
  const user = await getCurrentUser();
  const [posts, topics] = await Promise.all([getSquareFeed(user?.id), getSquareTopics()]);
  return <YesSquare posts={posts} topics={topics} signedIn={Boolean(user)} />;
}
