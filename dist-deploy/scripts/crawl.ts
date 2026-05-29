import * as cheerio from "cheerio";
import { CandidateEntityType, PrismaClient, ReviewStatus } from "@prisma/client";
import { crawlSources, type SourceRule } from "../lib/crawl-config";

const prisma = new PrismaClient();

type RawRecord = {
  entityType: CandidateEntityType;
  entityKey: string;
  title: string;
  summary?: string;
  sourceUrl?: string;
  confidence?: number;
  payload: Record<string, unknown>;
};

type AdapterResult = {
  source: SourceRule;
  status: "success" | "failed";
  message?: string;
  records: RawRecord[];
};

async function syncSources() {
  for (const source of crawlSources) {
    await prisma.dataSource.upsert({
      where: { id: source.id },
      update: {
        name: source.name,
        kind: source.kind,
        url: source.url,
        enabled: source.enabled,
        schedule: source.schedule,
        rules: source as unknown as object
      },
      create: {
        id: source.id,
        name: source.name,
        kind: source.kind,
        url: source.url,
        enabled: source.enabled,
        schedule: source.schedule,
        rules: source as unknown as object
      }
    });
  }
}

async function crawlOpenRouter(source: SourceRule): Promise<AdapterResult> {
  const response = await fetch(source.url!);
  if (!response.ok) return { source, status: "failed", records: [], message: `HTTP ${response.status}` };
  const json = await response.json();
  const data = Array.isArray(json.data) ? json.data.slice(0, source.rules.maxRecords ?? 200) : [];
  const records: RawRecord[] = data.map((item: Record<string, any>) => {
    const id = String(item.id ?? item.slug ?? item.name);
    const name = String(item.name ?? id);
    const provider = id.includes("/") ? id.split("/")[0] : name.split(" ")[0];
    return {
      entityType: CandidateEntityType.MODEL,
      entityKey: id,
      title: name,
      summary: item.description ? String(item.description).slice(0, 240) : `OpenRouter model ${name}`,
      sourceUrl: `https://openrouter.ai/${id}`,
      confidence: source.confidence,
      payload: {
        id,
        name,
        provider,
        context: item.context_length ?? item.top_provider?.context_length,
        pricing: item.pricing ?? null,
        architecture: item.architecture ?? null,
        raw: item
      }
    };
  });
  return { source, status: "success", records };
}

async function crawlHtmlIndex(source: SourceRule): Promise<AdapterResult> {
  if (!source.url) return { source, status: "failed", records: [], message: "Missing URL" };
  const response = await fetch(source.url, { headers: { "user-agent": "YesAllInAI crawler/0.1 (+https://yesallinai.com)" } });
  if (!response.ok) return { source, status: "failed", records: [], message: `HTTP ${response.status}` };
  const html = await response.text();
  const $ = cheerio.load(html);
  const title = $("title").text().trim() || source.name;
  const text = $("body").text().replace(/\s+/g, " ").trim().slice(0, 1200);
  const links = $("a")
    .slice(0, 40)
    .map((_, element) => ({ text: $(element).text().trim(), href: $(element).attr("href") }))
    .get()
    .filter((link) => link.text || link.href);

  return {
    source,
    status: "success",
    records: [
      {
        entityType: source.id.includes("arena") ? CandidateEntityType.ARENA_SCORE : CandidateEntityType.BENCHMARK_SCORE,
        entityKey: `${source.id}:${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        title,
        summary: text.slice(0, 240),
        sourceUrl: source.url,
        confidence: source.confidence,
        payload: { title, text, links, sourceUrl: source.url }
      }
    ]
  };
}

async function crawlManualSource(source: SourceRule): Promise<AdapterResult> {
  return {
    source,
    status: "success",
    message: "Manual source queued for curator review",
    records: [
      {
        entityType: CandidateEntityType.PROVIDER,
        entityKey: `${source.id}:manual-review`,
        title: `${source.name} review task`,
        summary: "Manual source requires curator supplied URLs and extraction rules.",
        confidence: source.confidence,
        payload: { source, todo: "Add provider URLs in admin before automated extraction." }
      }
    ]
  };
}

async function runAdapter(source: SourceRule): Promise<AdapterResult> {
  if (source.id === "openrouter") return crawlOpenRouter(source);
  if (source.kind === "html") return crawlHtmlIndex(source);
  return crawlManualSource(source);
}

async function persistResult(result: AdapterResult) {
  const run = await prisma.crawlRun.create({
    data: {
      sourceId: result.source.id,
      status: result.status,
      recordsFound: result.records.length,
      message: result.message,
      finishedAt: new Date()
    }
  });

  for (const record of result.records) {
    await prisma.rawSnapshot.create({
      data: {
        runId: run.id,
        entityKey: record.entityKey,
        payload: record.payload,
        status: ReviewStatus.PENDING
      }
    });

    await prisma.reviewCandidate.upsert({
      where: {
        sourceId_entityType_entityKey: {
          sourceId: result.source.id,
          entityType: record.entityType,
          entityKey: record.entityKey
        }
      },
      update: {
        title: record.title,
        summary: record.summary,
        payload: record.payload,
        sourceUrl: record.sourceUrl,
        confidence: record.confidence ?? result.source.confidence,
        status: ReviewStatus.PENDING
      },
      create: {
        sourceId: result.source.id,
        entityType: record.entityType,
        entityKey: record.entityKey,
        title: record.title,
        summary: record.summary,
        payload: record.payload,
        sourceUrl: record.sourceUrl,
        confidence: record.confidence ?? result.source.confidence,
        status: ReviewStatus.PENDING
      }
    });
  }

  return run;
}

async function main() {
  const argSource = process.argv.find((arg) => arg.startsWith("--source="))?.split("=")[1];
  await syncSources();
  const selected = crawlSources.filter((source) => source.enabled && (!argSource || source.id === argSource));
  const results: AdapterResult[] = [];

  for (const source of selected) {
    try {
      const result = await runAdapter(source);
      await persistResult(result);
      results.push(result);
    } catch (error) {
      const result: AdapterResult = { source, status: "failed", records: [], message: error instanceof Error ? error.message : String(error) };
      await persistResult(result);
      results.push(result);
    }
  }

  console.log(JSON.stringify({
    createdAt: new Date().toISOString(),
    results: results.map((result) => ({ source: result.source.id, status: result.status, records: result.records.length, message: result.message }))
  }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
