"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const postSchema = z.object({
  body: z.string().min(2).max(500),
  locationLabel: z.string().max(80).optional(),
  approximateArea: z.string().max(80).optional()
});

const commentSchema = z.object({
  postId: z.string().min(1),
  body: z.string().min(1).max(240)
});

const idSchema = z.object({ postId: z.string().min(1) });

export async function createSquarePost(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const parsed = postSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const topicName = parsed.data.body.match(/#[\p{L}\p{N}_-]+/u)?.[0] ?? "#AI";
  const topic = await prisma.squareTopic.upsert({
    where: { name: topicName },
    update: {},
    create: { name: topicName }
  });

  const post = await prisma.squarePost.create({
    data: {
      authorId: user.id,
      topicId: topic.id,
      body: parsed.data.body,
      locationLabel: parsed.data.locationLabel || user.location || "Approx. location",
      approximateArea: parsed.data.approximateArea || "near you"
    }
  });

  await addPoints(user.id, 5, "发布 Yes广场动态", post.id);
  revalidatePath("/square");
}

export async function createSquareComment(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const parsed = commentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const comment = await prisma.squareComment.create({
    data: {
      postId: parsed.data.postId,
      authorId: user.id,
      body: parsed.data.body
    }
  });
  await addPoints(user.id, 2, "评论 Yes广场动态", comment.id);
  revalidatePath("/square");
}

export async function toggleSquareLike(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const parsed = idSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const existing = await prisma.squareLike.findUnique({
    where: { postId_userId: { postId: parsed.data.postId, userId: user.id } }
  });

  if (existing) {
    await prisma.squareLike.delete({ where: { id: existing.id } });
  } else {
    await prisma.squareLike.create({ data: { postId: parsed.data.postId, userId: user.id } });
    const post = await prisma.squarePost.findUnique({ where: { id: parsed.data.postId }, select: { authorId: true } });
    if (post && post.authorId !== user.id) await addPoints(post.authorId, 1, "动态收到点赞", parsed.data.postId);
  }
  revalidatePath("/square");
}

export async function createSquareRepost(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const parsed = idSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;

  const repost = await prisma.squareRepost.create({
    data: { postId: parsed.data.postId, userId: user.id }
  });
  await addPoints(user.id, 3, "转发 Yes广场动态", repost.id);
  revalidatePath("/square");
}

async function addPoints(userId: string, amount: number, description: string, reference: string) {
  await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { points: { increment: amount } } }),
    prisma.pointsTransaction.create({
      data: {
        userId,
        type: "EARN",
        amount,
        description,
        reference
      }
    })
  ]);
}
