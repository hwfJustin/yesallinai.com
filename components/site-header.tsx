"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Gauge, Menu, Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Route } from "next";
import { LanguageSwitcher } from "@/components/language-switcher";
import { localeFromPathname, stripLocale, withLocale } from "@/lib/i18n";

const nav: Array<{ href: Route; key: string }> = [
  { href: "/leaderboards", key: "leaderboards" },
  { href: "/benchmarks", key: "benchmarks" },
  { href: "/compare", key: "compare" },
  { href: "/models", key: "models" },
  { href: "/news", key: "news" },
  { href: "/arenas", key: "arenas" },
  { href: "/square", key: "square" },
  { href: "/router", key: "router" },
  { href: "/services", key: "services" }
];

export function SiteHeader({ labels, signedIn = false }: { labels: Record<string, string>; signedIn?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const locale = localeFromPathname(pathname);
  const cleanPathname = stripLocale(pathname);
  const href = (path: Route) => withLocale(path, locale) as Route;
  const active = (path: Route) => cleanPathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={href("/")} className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex size-9 items-center justify-center rounded-md bg-brand text-white">
            <Gauge size={20} />
          </span>
          <span>YesAllInAI</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium text-ink/70 hover:bg-white hover:text-ink",
                active(item.href) && "bg-white text-ink shadow-sm"
              )}
            >
              {labels[item.key]}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />
          <Link href={href("/search")} className="rounded-md border border-line bg-white p-2" aria-label={labels.search}>
            <Search size={18} />
          </Link>
          <Link href={href("/api-docs")} className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold">
            {labels.api}
          </Link>
          <Link href={href("/admin")} className="rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white">
            {labels.admin}
          </Link>
          <Link href={href(signedIn ? "/account" : "/login")} className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold">
            {signedIn ? "用户中心" : "登录"}
          </Link>
        </div>
        <button className="rounded-md border border-line bg-white p-2 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">
          <Menu size={20} />
        </button>
      </div>
      {open ? (
        <div className="border-t border-line bg-paper px-4 py-3 lg:hidden">
          <div className="grid gap-1">
            {nav.map((item) => (
              <Link key={item.href} href={href(item.href)} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white" onClick={() => setOpen(false)}>
                {labels[item.key]}
              </Link>
            ))}
            <LanguageSwitcher />
            <Link href={href("/admin")} className="mt-2 flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white">
              <BarChart3 size={16} /> {labels.admin}
            </Link>
            <Link href={href(signedIn ? "/account" : "/login")} className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold" onClick={() => setOpen(false)}>
              {signedIn ? "用户中心" : "登录"}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
