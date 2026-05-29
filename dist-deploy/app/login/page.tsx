import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth-forms";
import { PageShell } from "@/components/page-shell";
import { getCurrentUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect("/account");

  return (
    <PageShell title="登录" eyebrow="Account" description="登录后可以发布 Yes广场动态、评论、管理积分和钱包。">
      <div className="mx-auto max-w-md rounded-lg border border-line bg-white p-6 shadow-soft">
        <LoginForm />
        <p className="mt-5 text-center text-sm text-ink/60">
          还没有账号？ <Link href="/register" className="font-semibold text-brand">立即注册</Link>
        </p>
      </div>
    </PageShell>
  );
}
