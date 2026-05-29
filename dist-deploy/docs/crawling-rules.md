# YesAllInAI crawling rules

## Pipeline

```text
Source config -> Adapter fetch -> RawSnapshot -> ReviewCandidate -> Admin review -> Publish
```

The crawler never publishes high-impact model, benchmark, price, or arena changes directly. It records raw evidence and creates review candidates first.

## Source classes

- API sources: preferred when available. Example: OpenRouter model catalog.
- HTML sources: allowed for public pages with conservative rate limits and source links.
- RSS/news sources: used for model launches, release notes, and pricing changes.
- Manual sources: official provider docs that require curator-provided URLs or special extraction rules.

## Review rules

- Model metadata changes require manual review.
- Pricing changes require manual review.
- Benchmark and arena score updates require manual review.
- News candidates require editor review before publishing.
- Low-risk fields may be auto-filled into drafts, but not public pages.

## Deduplication

- Models: source id + model id/canonical slug.
- Benchmark scores: model + benchmark + source.
- Arena scores: arena + model + source.
- Articles: canonical URL.

## Current source config

Configured in `lib/crawl-config.ts`:

- `openrouter`: model catalog and pricing candidates every 6 hours.
- `huggingface-open-llm`: benchmark/model candidates daily.
- `lmarena`: arena/model candidates daily.
- `provider-docs`: official docs review task weekly.
- `ai-news`: release/news candidates every 30 minutes.

## Commands

```bash
npm run crawl
npm run crawl -- --source=openrouter
```

Required environment:

```bash
DATABASE_URL="postgresql://..."
```

## Production cron

Recommended cron entry:

```cron
*/30 * * * * cd /var/data2/yesallinai.com && /usr/bin/npm run crawl >> /var/log/yesallinai-crawl.log 2>&1
```
