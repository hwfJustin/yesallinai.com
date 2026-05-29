import { redirect } from "next/navigation";
import { Coins, CreditCard, Gift, LogOut, MapPin, ShieldCheck, UserRound, WalletCards } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { PageShell } from "@/components/page-shell";
import { getCurrentUser, type CurrentUser } from "@/lib/auth";

export default async function AccountPage() {
  const user: CurrentUser | null = await getCurrentUser();
  if (!user) redirect("/login");

  const wallet = user.wallet;
  const pointLogs = user.pointLogs as Array<{ id: string; amount: number; description: string; createdAt: Date }>;

  return (
    <PageShell title="用户中心" eyebrow={`@${user.username}`} description="管理个人资料、积分、钱包、广场身份和账户安全。">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-lg border border-line bg-white p-6 shadow-soft">
          <div className="flex items-center gap-4">
            <div className="flex size-16 items-center justify-center rounded-lg bg-brand text-xl font-semibold text-white">
              {user.displayName.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{user.displayName}</h2>
              <p className="text-sm text-ink/60">{user.email}</p>
              <div className="mt-2 inline-flex items-center gap-1 rounded bg-paper px-2 py-1 text-xs font-semibold text-brand">
                <ShieldCheck size={14} /> {user.role}
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-3 text-sm">
            <Info icon={UserRound} label="用户名" value={`@${user.username}`} />
            <Info icon={MapPin} label="大致位置" value={user.location ?? "未设置"} />
            <Info icon={Gift} label="加入时间" value={user.createdAt.toLocaleDateString()} />
          </div>
          <form action={logoutAction} className="mt-6">
            <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold">
              <LogOut size={16} /> 退出登录
            </button>
          </form>
        </section>

        <section className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Metric icon={Coins} label="可用积分" value={user.points.toLocaleString()} />
            <Metric icon={WalletCards} label="钱包余额" value={`${Number(wallet?.balance ?? 0).toFixed(2)} ${wallet?.currency ?? "YES"}`} />
            <Metric icon={CreditCard} label="冻结金额" value={`${Number(wallet?.locked ?? 0).toFixed(2)} ${wallet?.currency ?? "YES"}`} />
          </div>
          <div className="rounded-lg border border-line bg-white p-6 shadow-soft">
            <h2 className="mb-4 text-lg font-semibold">积分明细</h2>
            <div className="grid gap-3">
              {pointLogs.length ? pointLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between rounded-md bg-paper px-3 py-3 text-sm">
                  <div>
                    <div className="font-semibold">{log.description}</div>
                    <div className="text-xs text-ink/50">{log.createdAt.toLocaleString()}</div>
                  </div>
                  <div className="font-semibold text-brand">{log.amount > 0 ? "+" : ""}{log.amount}</div>
                </div>
              )) : <div className="rounded-md bg-paper px-3 py-3 text-sm text-ink/60">暂无积分记录</div>}
            </div>
          </div>
          <div className="rounded-lg border border-line bg-white p-6 shadow-soft">
            <h2 className="mb-4 text-lg font-semibold">钱包功能</h2>
            <div className="grid gap-3 md:grid-cols-3">
              {["充值", "提现", "账单"].map((item) => (
                <button key={item} className="rounded-md border border-line bg-paper px-4 py-3 text-sm font-semibold">
                  {item}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm leading-6 text-ink/60">
              当前为运营后台可用的钱包雏形，可用于创作者奖励、积分兑换、数据 API 套餐、广场任务奖励和活动空投。
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}

function Metric({ icon: Icon, label, value }: { icon: typeof Coins; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <Icon size={20} className="text-brand" />
      <div className="mt-3 text-2xl font-semibold">{value}</div>
      <div className="mt-1 text-sm text-ink/60">{label}</div>
    </div>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof UserRound; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-md bg-paper px-3 py-3">
      <span className="inline-flex items-center gap-2 text-ink/60"><Icon size={16} /> {label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
