import Link from "next/link";
import type { Route } from "next";
import type { ModelRecord } from "@/lib/data";
import { getDictionary, withLocale } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

export async function ModelTable({ models }: { models: ModelRecord[] }) {
  const locale = await getRequestLocale();
  const t = getDictionary(locale).table;
  const href = (path: Route) => withLocale(path, locale) as Route;

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-left text-sm">
          <thead className="bg-paper text-xs uppercase text-ink/55">
            <tr>
              <th className="px-4 py-3">{t.rank}</th>
              <th className="px-4 py-3">{t.model}</th>
              <th className="px-4 py-3">{t.provider}</th>
              <th className="px-4 py-3">{t.score}</th>
              <th className="px-4 py-3">{t.coding}</th>
              <th className="px-4 py-3">{t.math}</th>
              <th className="px-4 py-3">{t.context}</th>
              <th className="px-4 py-3">{t.price}</th>
              <th className="px-4 py-3">{t.speed}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {models.map((model, index) => (
              <tr key={model.id} className="hover:bg-paper/70">
                <td className="px-4 py-4 font-semibold">{index + 1}</td>
                <td className="px-4 py-4">
                  <Link href={href(`/models/${model.id}` as Route)} className="font-semibold hover:text-brand">
                    {model.name}
                  </Link>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {model.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="rounded bg-paper px-2 py-0.5 text-xs text-ink/65">
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4">{model.provider}</td>
                <td className="px-4 py-4 font-semibold text-brand">{model.score.toFixed(1)}</td>
                <td className="px-4 py-4">{model.coding}</td>
                <td className="px-4 py-4">{model.math}</td>
                <td className="px-4 py-4">{Intl.NumberFormat("en", { notation: "compact" }).format(model.context)}</td>
                <td className="px-4 py-4">${model.inputPrice}/${model.outputPrice}</td>
                <td className="px-4 py-4">{model.speed} tok/s</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
