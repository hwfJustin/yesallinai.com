import { CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { getDictionary } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n-server";

const services = ["Model selection reports", "Private benchmark design", "LLM router configuration", "Crawler and data pipeline setup", "Evaluation dashboard implementation", "Enterprise model monitoring"];

export default async function ServicesPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <PageShell title={t.pages.servicesTitle} eyebrow={t.nav.services} description={t.pages.servicesDescription}>
      <div className="grid gap-3 md:grid-cols-2">
        {services.map((service) => (
          <div key={service} className="flex items-center gap-3 rounded-lg border border-line bg-white p-5 shadow-soft">
            <CheckCircle2 size={20} className="shrink-0 text-brand" />
            <span className="font-semibold">{service}</span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
