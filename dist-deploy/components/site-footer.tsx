import Link from "next/link";
import type { Route } from "next";
import { getDictionary, withLocale } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

const groups: Array<{ key: keyof ReturnType<typeof getDictionary>["footer"]; title: string; links: Array<[string, keyof ReturnType<typeof getDictionary>["nav"], Route]> }> = [
  {
    key: "product",
    title: "Product",
    links: [
      ["Leaderboards", "leaderboards", "/leaderboards"],
      ["Benchmarks", "benchmarks", "/benchmarks"],
      ["Compare", "compare", "/compare"],
      ["Models", "models", "/models"]
    ]
  },
  {
    key: "data",
    title: "Data",
    links: [
      ["API", "api", "/api-docs"],
      ["Router", "router", "/router"],
      ["Services", "services", "/services"],
      ["Arenas", "arenas", "/arenas"]
    ]
  },
  {
    key: "company",
    title: "Company",
    links: [
      ["News", "news", "/news"],
      ["Yes Square", "square", "/square"],
      ["Blog", "news", "/blog"],
      ["Community", "community", "/community"],
      ["Admin", "admin", "/admin"]
    ]
  }
];

export async function SiteFooter() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const localize = (path: Route) => withLocale(path, locale) as Route;

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_repeat(3,1fr)] lg:px-8">
        <div>
          <div className="text-lg font-semibold">YesAllInAI</div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ink/65">{t.footer.description}</p>
        </div>
        {groups.map((group) => (
          <div key={group.title}>
            <div className="text-sm font-semibold">{t.footer[group.key]}</div>
            <div className="mt-3 grid gap-2 text-sm text-ink/65">
              {group.links.map(([label, key, path]) => (
                <Link key={path} href={localize(path)} className="hover:text-ink">
                  {t.nav[key] ?? label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
