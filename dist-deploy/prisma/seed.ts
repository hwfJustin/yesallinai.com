import { PrismaClient, ModelType } from "@prisma/client";
import { benchmarks, models, news } from "../lib/data";
import { hashPassword } from "../lib/password";

const prisma = new PrismaClient();

function toModelType(type: string): ModelType {
  const map: Record<string, ModelType> = {
    Frontier: ModelType.FRONTIER,
    Open: ModelType.OPEN,
    Coding: ModelType.CODING,
    Vision: ModelType.VISION,
    Image: ModelType.IMAGE,
    Reasoning: ModelType.REASONING
  };
  return map[type] ?? ModelType.FRONTIER;
}

async function main() {
  for (const model of models) {
    const provider = await prisma.provider.upsert({
      where: { name: model.provider },
      update: {},
      create: { name: model.provider }
    });

    await prisma.aiModel.upsert({
      where: { id: model.id },
      update: {
        name: model.name,
        providerId: provider.id,
        type: toModelType(model.type),
        license: model.license,
        releaseDate: new Date(model.releaseDate),
        context: model.context,
        inputPrice: model.inputPrice,
        outputPrice: model.outputPrice,
        speed: model.speed,
        score: model.score,
        reasoning: model.reasoning,
        coding: model.coding,
        math: model.math,
        writing: model.writing,
        vision: model.vision,
        arena: model.arena,
        tags: model.tags,
        summary: model.summary
      },
      create: {
        id: model.id,
        name: model.name,
        providerId: provider.id,
        type: toModelType(model.type),
        license: model.license,
        releaseDate: new Date(model.releaseDate),
        context: model.context,
        inputPrice: model.inputPrice,
        outputPrice: model.outputPrice,
        speed: model.speed,
        score: model.score,
        reasoning: model.reasoning,
        coding: model.coding,
        math: model.math,
        writing: model.writing,
        vision: model.vision,
        arena: model.arena,
        tags: model.tags,
        summary: model.summary
      }
    });
  }

  for (const benchmark of benchmarks) {
    await prisma.benchmark.upsert({
      where: { id: benchmark.id },
      update: {
        name: benchmark.name,
        category: benchmark.category,
        description: benchmark.description,
        unit: benchmark.unit
      },
      create: {
        id: benchmark.id,
        name: benchmark.name,
        category: benchmark.category,
        description: benchmark.description,
        unit: benchmark.unit
      }
    });
  }

  for (const article of news) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {
        title: article.title,
        tag: article.tag,
        excerpt: article.excerpt,
        body: article.excerpt,
        published: true
      },
      create: {
        slug: article.slug,
        title: article.title,
        tag: article.tag,
        excerpt: article.excerpt,
        body: article.excerpt,
        published: true
      }
    });
  }

  await prisma.rankingRule.upsert({
    where: { name: "default-composite" },
    update: { active: true },
    create: {
      name: "default-composite",
      active: true,
      weights: {
        reasoning: 24,
        coding: 22,
        math: 15,
        writing: 12,
        arena: 15,
        latency: 6,
        price: 6
      }
    }
  });

  for (const source of [
    ["openrouter", "OpenRouter model catalog", "api", "https://openrouter.ai/api/v1/models"],
    ["huggingface-open-llm", "Hugging Face Open LLM Leaderboard", "api/html", "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard"],
    ["lmsys-arena", "Chatbot Arena rankings", "html", "https://lmarena.ai/leaderboard"]
  ]) {
    await prisma.dataSource.upsert({
      where: { id: source[0] },
      update: { name: source[1], kind: source[2], url: source[3] },
      create: { id: source[0], name: source[1], kind: source[2], url: source[3] }
    });
  }

  const demoUser = await prisma.user.upsert({
    where: { email: "demo@yesallinai.com" },
    update: {},
    create: {
      email: "demo@yesallinai.com",
      username: "demo",
      displayName: "Yes Demo",
      passwordHash: hashPassword("yesallinai123"),
      points: 1280,
      wallet: {
        create: {
          balance: 288,
          transactions: {
            create: {
              type: "CREDIT",
              amount: 288,
              description: "演示账号初始化余额"
            }
          }
        }
      },
      pointLogs: {
        createMany: {
          data: [
            { type: "EARN", amount: 1000, description: "演示账号初始化积分" },
            { type: "EARN", amount: 180, description: "发布广场动态奖励" },
            { type: "EARN", amount: 100, description: "完善资料奖励" }
          ]
        }
      }
    }
  });

  const topics = await Promise.all(
    ["#Claude", "#Routing", "#OpenModels"].map((name) =>
      prisma.squareTopic.upsert({
        where: { name },
        update: {},
        create: { name }
      })
    )
  );

  for (const [index, post] of [
    ["Claude 3.5 Sonnet still feels strongest for refactoring large repos. The gap is not just benchmark score, it is fewer correction loops.", topics[0].id, "Shanghai", "2.4 km"],
    ["We are routing short extraction jobs to lower-cost open models, then escalating uncertain outputs. Latency is down 37% this week.", topics[1].id, "Singapore", "nearby region"],
    ["Open-weight coding models are becoming good enough for private internal agents. The next bottleneck is eval design, not model access.", topics[2].id, "Tokyo", "local feed"]
  ].entries()) {
    const id = `seed-square-${index + 1}`;
    await prisma.squarePost.upsert({
      where: { id },
      update: {},
      create: {
        id,
        authorId: demoUser.id,
        topicId: post[1],
        body: post[0],
        locationLabel: post[2],
        approximateArea: post[3],
        sentiment: index === 0 ? "bullish" : index === 1 ? "watch" : "neutral"
      }
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
