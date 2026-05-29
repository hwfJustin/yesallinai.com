"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSession, destroySession, hashPassword, verifyPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const registerSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(24).regex(/^[a-zA-Z0-9_]+$/),
  displayName: z.string().min(2).max(40),
  password: z.string().min(8)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export type AuthState = {
  ok?: boolean;
  error?: string;
};

export async function registerAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "请填写有效的邮箱、用户名和至少 8 位密码。" };

  const { email, username, displayName, password } = parsed.data;
  const exists = await prisma.user.findFirst({
    where: { OR: [{ email: email.toLowerCase() }, { username }] }
  });
  if (exists) return { error: "邮箱或用户名已被使用。" };

  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      username,
      displayName,
      passwordHash: hashPassword(password),
      wallet: {
        create: {
          balance: 50,
          transactions: {
            create: {
              type: "CREDIT",
              amount: 50,
              description: "注册奖励钱包体验金"
            }
          }
        }
      },
      pointLogs: {
        create: {
          type: "EARN",
          amount: 100,
          description: "注册奖励积分"
        }
      }
    }
  });

  await createSession(user.id);
  redirect("/account");
}

export async function loginAction(_state: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "请输入有效邮箱和密码。" };

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return { error: "邮箱或密码不正确。" };
  }

  await createSession(user.id);
  redirect("/account");
}

export async function logoutAction() {
  await destroySession();
  redirect("/login");
}
