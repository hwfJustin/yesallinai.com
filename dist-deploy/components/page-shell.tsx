import type { ReactNode } from "react";

export function PageShell({ title, eyebrow, description, children }: { title: string; eyebrow?: string; description?: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        {eyebrow ? <div className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">{eyebrow}</div> : null}
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        {description ? <p className="mt-3 text-base leading-7 text-ink/65">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}
