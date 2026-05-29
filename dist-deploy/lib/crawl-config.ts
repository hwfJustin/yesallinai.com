export type SourceRule = {
  id: string;
  name: string;
  kind: "api" | "html" | "rss" | "manual";
  url?: string;
  enabled: boolean;
  schedule: string;
  entityTypes: string[];
  freshnessHours: number;
  confidence: number;
  rules: {
    respectRobots?: boolean;
    maxRecords?: number;
    dedupeBy: string[];
    requiresReview: boolean;
    publishMode: "manual" | "auto-low-risk";
    fields: string[];
  };
};

export const crawlSources: SourceRule[] = [
  {
    id: "openrouter",
    name: "OpenRouter model catalog",
    kind: "api",
    url: "https://openrouter.ai/api/v1/models",
    enabled: true,
    schedule: "0 */6 * * *",
    entityTypes: ["MODEL", "PRICING"],
    freshnessHours: 6,
    confidence: 0.82,
    rules: {
      maxRecords: 200,
      dedupeBy: ["id", "canonical_slug"],
      requiresReview: true,
      publishMode: "manual",
      fields: ["name", "provider", "context", "inputPrice", "outputPrice", "pricing", "description"]
    }
  },
  {
    id: "huggingface-open-llm",
    name: "Hugging Face Open LLM Leaderboard",
    kind: "html",
    url: "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard",
    enabled: true,
    schedule: "0 2 * * *",
    entityTypes: ["BENCHMARK_SCORE", "MODEL"],
    freshnessHours: 24,
    confidence: 0.74,
    rules: {
      respectRobots: true,
      maxRecords: 80,
      dedupeBy: ["model_name", "benchmark_name"],
      requiresReview: true,
      publishMode: "manual",
      fields: ["model", "benchmark", "score", "license", "sourceUrl"]
    }
  },
  {
    id: "lmarena",
    name: "LMArena public rankings",
    kind: "html",
    url: "https://lmarena.ai/leaderboard",
    enabled: true,
    schedule: "0 3 * * *",
    entityTypes: ["ARENA_SCORE", "MODEL"],
    freshnessHours: 24,
    confidence: 0.76,
    rules: {
      respectRobots: true,
      maxRecords: 80,
      dedupeBy: ["arena", "model"],
      requiresReview: true,
      publishMode: "manual",
      fields: ["arena", "model", "elo", "votes", "sourceUrl"]
    }
  },
  {
    id: "provider-docs",
    name: "Official provider pricing and model docs",
    kind: "manual",
    enabled: true,
    schedule: "0 4 * * 1",
    entityTypes: ["MODEL", "PRICING", "PROVIDER"],
    freshnessHours: 168,
    confidence: 0.88,
    rules: {
      respectRobots: true,
      maxRecords: 120,
      dedupeBy: ["provider", "model"],
      requiresReview: true,
      publishMode: "manual",
      fields: ["provider", "model", "pricing", "context", "releaseDate", "sourceUrl"]
    }
  },
  {
    id: "ai-news",
    name: "AI model news and release notes",
    kind: "rss",
    enabled: true,
    schedule: "*/30 * * * *",
    entityTypes: ["ARTICLE", "MODEL"],
    freshnessHours: 1,
    confidence: 0.65,
    rules: {
      maxRecords: 50,
      dedupeBy: ["url"],
      requiresReview: true,
      publishMode: "manual",
      fields: ["title", "excerpt", "url", "publishedAt", "modelsMentioned"]
    }
  }
];
