# YesAllInAI

YesAllInAI is an independent LLM ranking, benchmark, model catalog, news, arena, routing, services, API, and admin platform for `yesallinai.com`.

## Features

- Public LLM leaderboards and use-case rankings
- Benchmark catalog for GPQA, MMLU, MMLU-Pro, AIME, MATH, HumanEval, MMMU, LiveCodeBench, and SWE-Bench Verified
- Model catalog and detail pages
- Side-by-side comparison page
- News, arenas, router, services, community, and API docs channels
- Admin console for models, benchmarks, crawler jobs, ranking rules, news, and review queue
- Prisma schema for providers, models, benchmark scores, data sources, crawl runs, raw snapshots, ranking rules, and articles
- Extensible crawler script for public data sources

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

For database-backed operation, set `DATABASE_URL`, then run:

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

## Data pipeline

The intended flow is:

```text
Source adapter -> Raw snapshot -> Normalize -> Review queue -> Publish -> Public API and pages
```

Crawler adapters should use public APIs or publicly accessible pages and preserve source URLs for review.

See [docs/crawling-rules.md](docs/crawling-rules.md) for source rules, review policy, deduplication, and production cron setup.
