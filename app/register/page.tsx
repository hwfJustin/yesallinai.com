import Link from "next/link";
import { redirect } from "next/navigation";
import { RegisterForm } from "@/components/auth-forms";
import { PageShell } from "@/components/page-shell";
import { getCurrentUser } from "@/lib/auth";

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect("/account");

  return (
    <PageShell title="注册" eyebrow="Account" description="创建账号后可获得初始积分和 YES 钱包体验金。">
      <div className="mx-auto max-w-md rounded-lg border border-line bg-white p-6 shadow-soft">
        <RegisterForm />
        <p className="mt-5 text-center text-sm text-ink/60">
          已有账号？ <Link href="/login" className="font-semibold text-brand">去登录</Link>
        </p>
      </div>
    </PageShell>
  );
}
