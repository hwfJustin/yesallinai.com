export type ModelRecord = {
  id: string;
  name: string;
  provider: string;
  type: "Frontier" | "Open" | "Coding" | "Vision" | "Image" | "Reasoning";
  license: string;
  releaseDate: string;
  context: number;
  inputPrice: number;
  outputPrice: number;
  speed: number;
  score: number;
  reasoning: number;
  coding: number;
  math: number;
  writing: number;
  vision: number;
  arena: number;
  tags: string[];
  summary: string;
};

export type BenchmarkRecord = {
  id: string;
  name: string;
  category: string;
  description: string;
  bestModel: string;
  bestScore: number;
  unit: string;
  updatedAt: string;
};

export const models: ModelRecord[] = [
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    type: "Frontier",
    license: "Proprietary",
    releaseDate: "2024-05-13",
    context: 128000,
    inputPrice: 2.5,
    outputPrice: 10,
    speed: 104,
    score: 91.4,
    reasoning: 90,
    coding: 88,
    math: 89,
    writing: 94,
    vision: 92,
    arena: 91,
    tags: ["multimodal", "fast", "agent-ready"],
    summary: "Balanced flagship model with strong multimodal, writing, and tool-use performance."
  },
  {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "Anthropic",
    type: "Coding",
    license: "Proprietary",
    releaseDate: "2024-06-20",
    context: 200000,
    inputPrice: 3,
    outputPrice: 15,
    speed: 79,
    score: 92.1,
    reasoning: 92,
    coding: 94,
    math: 88,
    writing: 95,
    vision: 86,
    arena: 93,
    tags: ["coding", "long-context", "writing"],
    summary: "High-signal model for coding, analysis, and polished long-form output."
  },
  {
    id: "gemini-1-5-pro",
    name: "Gemini 1.5 Pro",
    provider: "Google",
    type: "Frontier",
    license: "Proprietary",
    releaseDate: "2024-02-15",
    context: 2000000,
    inputPrice: 3.5,
    outputPrice: 10.5,
    speed: 62,
    score: 89.2,
    reasoning: 88,
    coding: 84,
    math: 86,
    writing: 89,
    vision: 91,
    arena: 88,
    tags: ["long-context", "multimodal", "google"],
    summary: "Very long context window with strong document and multimodal workflows."
  },
  {
    id: "llama-3-1-405b",
    name: "Llama 3.1 405B",
    provider: "Meta",
    type: "Open",
    license: "Llama",
    releaseDate: "2024-07-23",
    context: 128000,
    inputPrice: 2.7,
    outputPrice: 2.7,
    speed: 41,
    score: 87.8,
    reasoning: 88,
    coding: 85,
    math: 86,
    writing: 87,
    vision: 61,
    arena: 86,
    tags: ["open-weight", "self-hostable", "reasoning"],
    summary: "Leading open-weight general model for teams that need control and portability."
  },
  {
    id: "deepseek-coder-v2",
    name: "DeepSeek-Coder V2",
    provider: "DeepSeek",
    type: "Coding",
    license: "Open",
    releaseDate: "2024-06-17",
    context: 128000,
    inputPrice: 0.14,
    outputPrice: 0.28,
    speed: 72,
    score: 86.5,
    reasoning: 84,
    coding: 93,
    math: 87,
    writing: 80,
    vision: 0,
    arena: 84,
    tags: ["coding", "open-weight", "cost-efficient"],
    summary: "Cost-effective coding model with strong repository and competitive programming skills."
  },
  {
    id: "mistral-large-2",
    name: "Mistral Large 2",
    provider: "Mistral AI",
    type: "Open",
    license: "Research",
    releaseDate: "2024-07-24",
    context: 128000,
    inputPrice: 2,
    outputPrice: 6,
    speed: 86,
    score: 86.9,
    reasoning: 87,
    coding: 89,
    math: 84,
    writing: 86,
    vision: 0,
    arena: 85,
    tags: ["multilingual", "coding", "agents"],
    summary: "Efficient multilingual model with careful function calling and coding ability."
  }
];

export const benchmarks: BenchmarkRecord[] = [
  { id: "gpqa", name: "GPQA", category: "Reasoning", description: "Graduate-level science reasoning benchmark.", bestModel: "Claude 3.5 Sonnet", bestScore: 67.2, unit: "%", updatedAt: "2026-05-01" },
  { id: "mmlu", name: "MMLU", category: "Knowledge", description: "Massive multitask language understanding.", bestModel: "GPT-4o", bestScore: 88.7, unit: "%", updatedAt: "2026-05-01" },
  { id: "mmlu-pro", name: "MMLU-Pro", category: "Knowledge", description: "Harder MMLU variant with more options.", bestModel: "Claude 3.5 Sonnet", bestScore: 78.1, unit: "%", updatedAt: "2026-05-01" },
  { id: "aime", name: "AIME", category: "Math", description: "Competition math reasoning.", bestModel: "GPT-4o", bestScore: 76.4, unit: "%", updatedAt: "2026-05-01" },
  { id: "math", name: "MATH", category: "Math", description: "Multi-level mathematical problem solving.", bestModel: "Llama 3.1 405B", bestScore: 73.8, unit: "%", updatedAt: "2026-05-01" },
  { id: "humaneval", name: "HumanEval", category: "Coding", description: "Python function synthesis tasks.", bestModel: "DeepSeek-Coder V2", bestScore: 90.2, unit: "%", updatedAt: "2026-05-01" },
  { id: "mmmu", name: "MMMU", category: "Vision", description: "Multidisciplinary multimodal understanding.", bestModel: "GPT-4o", bestScore: 69.1, unit: "%", updatedAt: "2026-05-01" },
  { id: "livecodebench", name: "LiveCodeBench", category: "Coding", description: "Fresh coding challenge evaluation.", bestModel: "Claude 3.5 Sonnet", bestScore: 55.8, unit: "%", updatedAt: "2026-05-01" },
  { id: "swe-bench-verified", name: "SWE-Bench Verified", category: "Coding", description: "Real GitHub issue resolution benchmark.", bestModel: "Claude 3.5 Sonnet", bestScore: 49.0, unit: "%", updatedAt: "2026-05-01" }
];

export const news = [
  {
    slug: "model-routing-playbook",
    title: "A practical model routing playbook for production AI teams",
    tag: "Router",
    date: "2026-05-18",
    excerpt: "How to combine leaderboard scores, latency, and price into routing policies that survive real traffic."
  },
  {
    slug: "open-weight-trends",
    title: "Open-weight models are closing the coding gap",
    tag: "Analysis",
    date: "2026-05-12",
    excerpt: "Recent coding-specialized releases show a fast-moving cost/performance frontier for engineering agents."
  },
  {
    slug: "benchmark-data-quality",
    title: "Why benchmark provenance matters",
    tag: "Benchmarks",
    date: "2026-05-03",
    excerpt: "A data pipeline for model rankings needs raw snapshots, review states, and clear source attribution."
  }
];

export const arenas = [
  { slug: "chat-arena", name: "Chat Arena", leader: "Claude 3.5 Sonnet", votes: 184203, score: 1298 },
  { slug: "coding-arena", name: "Coding Arena", leader: "DeepSeek-Coder V2", votes: 93122, score: 1247 },
  { slug: "image-arena", name: "Image Arena", leader: "GPT-4o", votes: 65208, score: 1214 },
  { slug: "video-arena", name: "Video Arena", leader: "Gemini 1.5 Pro", votes: 22019, score: 1168 }
];

export function getModel(id: string) {
  return models.find((model) => model.id === id);
}

export function rankBy(metric: keyof Pick<ModelRecord, "score" | "coding" | "math" | "writing" | "vision" | "arena">) {
  return [...models].sort((a, b) => b[metric] - a[metric]);
}
