"use client";

import { useActionState } from "react";
import { loginAction, registerAction, type AuthState } from "@/app/actions/auth";

const initialState: AuthState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form action={action} className="grid gap-4">
      <Field name="email" label="邮箱" type="email" autoComplete="email" />
      <Field name="password" label="密码" type="password" autoComplete="current-password" />
      {state.error ? <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</div> : null}
      <button disabled={pending} className="rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
        {pending ? "登录中..." : "登录"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, initialState);

  return (
    <form action={action} className="grid gap-4">
      <Field name="email" label="邮箱" type="email" autoComplete="email" />
      <Field name="username" label="用户名" autoComplete="username" />
      <Field name="displayName" label="显示名称" autoComplete="name" />
      <Field name="password" label="密码" type="password" autoComplete="new-password" />
      {state.error ? <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</div> : null}
      <button disabled={pending} className="rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white disabled:opacity-60">
        {pending ? "注册中..." : "注册并领取奖励"}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", autoComplete }: { label: string; name: string; type?: string; autoComplete?: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input
        required
        name={name}
        type={type}
        autoComplete={autoComplete}
        className="rounded-md border border-line bg-paper px-3 py-3 text-sm font-normal outline-none focus:border-brand"
      />
    </label>
  );
}
