export const locales = ["zh-CN", "zh-TW", "en", "ja", "ko", "pt"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh-CN";

export const localeNames: Record<Locale, string> = {
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  en: "English",
  ja: "日本語",
  ko: "한국어",
  pt: "Português"
};

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && locales.includes(value as Locale));
}

export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return isLocale(segment) ? segment : defaultLocale;
}

export function stripLocale(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  return `/${segments.join("/")}`.replace(/\/$/, "") || "/";
}

export function withLocale(pathname: string, locale: Locale) {
  const clean = stripLocale(pathname);
  return locale === defaultLocale ? clean : `/${locale}${clean === "/" ? "" : clean}`;
}

type Messages = {
  nav: Record<string, string>;
  common: Record<string, string>;
  pages: Record<string, string>;
  table: Record<string, string>;
  footer: Record<string, string>;
  admin: Record<string, string>;
};

const zhCN: Messages = {
  nav: {
    leaderboards: "排行榜",
    benchmarks: "评测基准",
    compare: "模型对比",
    models: "模型库",
    news: "资讯",
    arenas: "竞技场",
    square: "Yes广场",
    router: "路由器",
    services: "服务",
    search: "搜索",
    admin: "后台",
    api: "API"
  },
  common: {
    viewLeaderboards: "查看排行榜",
    compareModels: "对比模型",
    allModels: "全部模型",
    dataPipeline: "数据管道",
    independent: "独立 AI 模型情报",
    sourcePipeline: "源适配器会采集原始快照、标准化模型元数据、把变更送入审核队列，并发布版本化排行榜数据。"
  },
  pages: {
    homeTitle: "yesallinai.com 的 LLM 排行榜、评测基准与模型路由数据",
    homeDescription: "从推理、代码、数学、写作、视觉、价格、延迟和竞技场分数等维度对比前沿与开源模型。",
    leaderboardTitle: "AI 排行榜",
    leaderboardDescription: "按使用场景、评测家族和运行约束浏览模型排名。",
    benchmarksTitle: "评测基准",
    benchmarksDescription: "追踪评测覆盖、分类冠军、数据新鲜度和来源证据。",
    modelsTitle: "模型库",
    modelsDescription: "标准化管理前沿、开源权重、代码、推理、图像和多模态模型。",
    compareTitle: "模型对比",
    compareDescription: "并排比较模型质量、价格、速度、上下文长度和能力分数。",
    newsTitle: "资讯",
    newsDescription: "追踪模型发布、评测变化、价格更新和评估笔记。",
    arenasTitle: "竞技场",
    arenasDescription: "面向聊天、代码、图像和视频模型的人类偏好排名。",
    routerTitle: "模型路由器",
    routerDescription: "基于评测、价格、速度和可靠性信号设计路由策略。",
    servicesTitle: "服务",
    servicesDescription: "围绕模型评估、排名、路由和监控的实施与咨询服务。",
    apiTitle: "API",
    apiDescription: "开放模型库、评测、排行榜、资讯和爬虫状态接口。",
    communityTitle: "社区",
    communityDescription: "提交数据修正、评测来源、模型发布和评估笔记。",
    searchTitle: "搜索",
    searchDescription: "搜索模型、评测、供应商和资讯。",
    benchmarkCoverage: "评测覆盖",
    compositeScore: "综合分数融合质量、代码、竞技场、速度和价格信号。"
  },
  table: {
    rank: "排名",
    model: "模型",
    provider: "供应商",
    score: "分数",
    coding: "代码",
    math: "数学",
    context: "上下文",
    price: "价格",
    speed: "速度",
    benchmark: "评测",
    category: "类别",
    leader: "领先模型",
    bestScore: "最佳分数",
    updated: "更新时间"
  },
  footer: {
    product: "产品",
    data: "数据",
    company: "公司",
    description: "为选择、路由和监控 AI 系统的团队提供独立模型情报。"
  },
  admin: {
    title: "管理后台",
    description: "管理 YesAllInAI 的模型数据、评测来源、排名逻辑、爬虫任务和内容发布。"
  }
};

const en: Messages = {
  nav: {
    leaderboards: "Leaderboards",
    benchmarks: "Benchmarks",
    compare: "Compare",
    models: "Models",
    news: "News",
    arenas: "Arenas",
    square: "Yes Square",
    router: "Router",
    services: "Services",
    search: "Search",
    admin: "Admin",
    api: "API"
  },
  common: {
    viewLeaderboards: "View leaderboards",
    compareModels: "Compare models",
    allModels: "All models",
    dataPipeline: "Data pipeline",
    independent: "Independent AI model intelligence",
    sourcePipeline: "Source adapters capture raw snapshots, normalize model metadata, queue changes for review, and publish versioned leaderboard data."
  },
  pages: {
    homeTitle: "LLM rankings, benchmarks, and routing data for yesallinai.com",
    homeDescription: "Compare frontier and open models across reasoning, coding, math, writing, vision, price, latency, and arena scores.",
    leaderboardTitle: "AI Leaderboards",
    leaderboardDescription: "Browse model rankings by use case, benchmark family, and operating constraints.",
    benchmarksTitle: "Benchmarks",
    benchmarksDescription: "Track benchmark coverage, category leaders, source freshness, and data provenance.",
    modelsTitle: "Models",
    modelsDescription: "A normalized catalog of frontier, open-weight, coding, reasoning, image, and multimodal models.",
    compareTitle: "Compare models",
    compareDescription: "Compare model quality, pricing, speed, context length, and capability scores.",
    newsTitle: "News",
    newsDescription: "Track launches, benchmark movements, pricing changes, and evaluation notes.",
    arenasTitle: "Arenas",
    arenasDescription: "Human preference arenas for chat, coding, image, and video model comparisons.",
    routerTitle: "Model Router",
    routerDescription: "Design routing policies using benchmark, price, speed, and reliability signals.",
    servicesTitle: "Services",
    servicesDescription: "Implementation and advisory services around model evaluation, ranking, routing, and monitoring.",
    apiTitle: "API",
    apiDescription: "Public endpoints for model catalog, benchmark coverage, leaderboards, news, and crawler status.",
    communityTitle: "Community",
    communityDescription: "Submit data corrections, benchmark sources, model launches, and evaluation notes.",
    searchTitle: "Search",
    searchDescription: "Search across models, benchmarks, providers, and news.",
    benchmarkCoverage: "Benchmark coverage",
    compositeScore: "Composite score using quality, coding, arena, speed, and price signals."
  },
  table: {
    rank: "Rank",
    model: "Model",
    provider: "Provider",
    score: "Score",
    coding: "Coding",
    math: "Math",
    context: "Context",
    price: "Price",
    speed: "Speed",
    benchmark: "Benchmark",
    category: "Category",
    leader: "Leader",
    bestScore: "Best score",
    updated: "Updated"
  },
  footer: {
    product: "Product",
    data: "Data",
    company: "Company",
    description: "Independent model intelligence for teams choosing, routing, and monitoring AI systems."
  },
  admin: {
    title: "Admin Console",
    description: "Manage YesAllInAI model data, benchmark sources, ranking logic, crawler jobs, and editorial publishing."
  }
};

function cloneWithOverrides(base: Messages, overrides: Partial<Messages>): Messages {
  return {
    nav: { ...base.nav, ...overrides.nav },
    common: { ...base.common, ...overrides.common },
    pages: { ...base.pages, ...overrides.pages },
    table: { ...base.table, ...overrides.table },
    footer: { ...base.footer, ...overrides.footer },
    admin: { ...base.admin, ...overrides.admin }
  };
}

export const dictionaries: Record<Locale, Messages> = {
  "zh-CN": zhCN,
  "zh-TW": cloneWithOverrides(zhCN, {
    nav: { leaderboards: "排行榜", benchmarks: "評測基準", compare: "模型對比", models: "模型庫", news: "資訊", arenas: "競技場", square: "Yes廣場", router: "路由器", services: "服務", search: "搜尋", admin: "後台" },
    common: { viewLeaderboards: "查看排行榜", compareModels: "對比模型", allModels: "全部模型", dataPipeline: "資料管道", independent: "獨立 AI 模型情報", sourcePipeline: "來源適配器會採集原始快照、標準化模型中繼資料、把變更送入審核佇列，並發布版本化排行榜資料。" },
    pages: { homeTitle: "yesallinai.com 的 LLM 排行榜、評測基準與模型路由資料", homeDescription: "從推理、程式碼、數學、寫作、視覺、價格、延遲和競技場分數等維度對比前沿與開源模型。", benchmarkCoverage: "評測覆蓋", compositeScore: "綜合分數融合品質、程式碼、競技場、速度和價格訊號。" },
    footer: { description: "為選擇、路由和監控 AI 系統的團隊提供獨立模型情報。" },
    admin: { title: "管理後台", description: "管理 YesAllInAI 的模型資料、評測來源、排名邏輯、爬蟲任務和內容發布。" }
  }),
  en,
  ja: cloneWithOverrides(en, {
    nav: { leaderboards: "ランキング", benchmarks: "ベンチマーク", compare: "比較", models: "モデル", news: "ニュース", arenas: "アリーナ", square: "Yes広場", router: "ルーター", services: "サービス", search: "検索", admin: "管理" },
    common: { viewLeaderboards: "ランキングを見る", compareModels: "モデルを比較", allModels: "すべてのモデル", dataPipeline: "データパイプライン", independent: "独立した AI モデルインテリジェンス", sourcePipeline: "ソースアダプターが生データを取得し、モデル情報を正規化し、レビュー待ちに入れて、バージョン付きランキングとして公開します。" },
    pages: { homeTitle: "yesallinai.com の LLM ランキング、ベンチマーク、ルーティングデータ", homeDescription: "推論、コーディング、数学、文章、視覚、価格、遅延、アリーナスコアで主要モデルとオープンモデルを比較します。", leaderboardTitle: "AI ランキング", leaderboardDescription: "用途、ベンチマーク群、運用条件別にモデルランキングを確認できます。", benchmarksTitle: "ベンチマーク", benchmarksDescription: "評価範囲、カテゴリ別リーダー、鮮度、データ出所を追跡します。", modelsTitle: "モデル", modelsDescription: "主要、オープンウェイト、コーディング、推論、画像、マルチモーダルモデルの標準化カタログです。", compareTitle: "モデル比較", compareDescription: "品質、価格、速度、コンテキスト長、能力スコアを横並びで比較します。", newsTitle: "ニュース", newsDescription: "リリース、ベンチマーク変動、価格変更、評価メモを追跡します。", arenasTitle: "アリーナ", arenasDescription: "チャット、コード、画像、動画モデルの人間選好ランキングです。", routerTitle: "モデルルーター", routerDescription: "ベンチマーク、価格、速度、信頼性に基づいてルーティング方針を設計します。", servicesTitle: "サービス", servicesDescription: "モデル評価、ランキング、ルーティング、監視の実装と支援サービスです。", apiTitle: "API", apiDescription: "モデル、ベンチマーク、ランキング、ニュース、クロール状況の公開 API です。", communityTitle: "コミュニティ", communityDescription: "データ修正、評価ソース、モデル発表、評価メモを投稿できます。", searchTitle: "検索", searchDescription: "モデル、ベンチマーク、プロバイダー、ニュースを検索します。", benchmarkCoverage: "ベンチマーク範囲", compositeScore: "品質、コーディング、アリーナ、速度、価格を組み合わせた総合スコアです。" },
    table: { rank: "順位", model: "モデル", provider: "提供元", score: "スコア", coding: "コード", math: "数学", context: "コンテキスト", price: "価格", speed: "速度", benchmark: "ベンチマーク", category: "カテゴリ", leader: "首位モデル", bestScore: "最高スコア", updated: "更新日" },
    footer: { product: "製品", data: "データ", company: "会社", description: "AI システムを選択、ルーティング、監視するチームのための独立したモデル情報。" },
    admin: { title: "管理コンソール", description: "モデルデータ、評価ソース、ランキングロジック、クロールジョブ、記事公開を管理します。" }
  }),
  ko: cloneWithOverrides(en, {
    nav: { leaderboards: "순위표", benchmarks: "벤치마크", compare: "비교", models: "모델", news: "뉴스", arenas: "아레나", square: "Yes 광장", router: "라우터", services: "서비스", search: "검색", admin: "관리자" },
    common: { viewLeaderboards: "순위표 보기", compareModels: "모델 비교", allModels: "전체 모델", dataPipeline: "데이터 파이프라인", independent: "독립 AI 모델 인텔리전스", sourcePipeline: "소스 어댑터가 원본 스냅샷을 수집하고 모델 메타데이터를 정규화한 뒤 검토 대기열을 거쳐 버전 관리된 순위 데이터로 게시합니다." },
    pages: { homeTitle: "yesallinai.com을 위한 LLM 순위, 벤치마크, 라우팅 데이터", homeDescription: "추론, 코딩, 수학, 글쓰기, 비전, 가격, 지연 시간, 아레나 점수로 프런티어 및 오픈 모델을 비교합니다。", leaderboardTitle: "AI 순위표", leaderboardDescription: "사용 사례, 벤치마크 그룹, 운영 조건별 모델 순위를 탐색합니다.", benchmarksTitle: "벤치마크", benchmarksDescription: "평가 범위, 카테고리 리더, 최신성, 데이터 출처를 추적합니다.", modelsTitle: "모델", modelsDescription: "프런티어, 오픈 가중치, 코딩, 추론, 이미지, 멀티모달 모델의 표준화된 카탈로그입니다.", compareTitle: "모델 비교", compareDescription: "품질, 가격, 속도, 컨텍스트 길이, 역량 점수를 나란히 비교합니다.", newsTitle: "뉴스", newsDescription: "출시, 벤치마크 변화, 가격 변경, 평가 노트를 추적합니다.", arenasTitle: "아레나", arenasDescription: "채팅, 코딩, 이미지, 비디오 모델 비교를 위한 사람 선호 순위입니다.", routerTitle: "모델 라우터", routerDescription: "벤치마크, 가격, 속도, 신뢰성 신호를 활용해 라우팅 정책을 설계합니다.", servicesTitle: "서비스", servicesDescription: "모델 평가, 순위, 라우팅, 모니터링 구현 및 자문 서비스입니다.", apiTitle: "API", apiDescription: "모델 카탈로그, 벤치마크, 순위표, 뉴스, 크롤러 상태 공개 엔드포인트입니다.", communityTitle: "커뮤니티", communityDescription: "데이터 수정, 벤치마크 출처, 모델 출시, 평가 노트를 제출합니다.", searchTitle: "검색", searchDescription: "모델, 벤치마크, 제공사, 뉴스를 검색합니다.", benchmarkCoverage: "벤치마크 범위", compositeScore: "품질, 코딩, 아레나, 속도, 가격 신호를 결합한 종합 점수입니다." },
    table: { rank: "순위", model: "모델", provider: "제공사", score: "점수", coding: "코딩", math: "수학", context: "컨텍스트", price: "가격", speed: "속도", benchmark: "벤치마크", category: "분류", leader: "선두 모델", bestScore: "최고 점수", updated: "업데이트" },
    footer: { product: "제품", data: "데이터", company: "회사", description: "AI 시스템을 선택, 라우팅, 모니터링하는 팀을 위한 독립 모델 인텔리전스입니다." },
    admin: { title: "관리 콘솔", description: "모델 데이터, 벤치마크 소스, 순위 로직, 크롤러 작업, 콘텐츠 발행을 관리합니다." }
  }),
  pt: cloneWithOverrides(en, {
    nav: { leaderboards: "Rankings", benchmarks: "Benchmarks", compare: "Comparar", models: "Modelos", news: "Notícias", arenas: "Arenas", square: "Yes Square", router: "Roteador", services: "Serviços", search: "Busca", admin: "Admin" },
    common: { viewLeaderboards: "Ver rankings", compareModels: "Comparar modelos", allModels: "Todos os modelos", dataPipeline: "Pipeline de dados", independent: "Inteligência independente de modelos de IA", sourcePipeline: "Adaptadores de fonte capturam snapshots brutos, normalizam metadados, enviam mudanças para revisão e publicam rankings versionados." },
    pages: { homeTitle: "Rankings, benchmarks e dados de roteamento LLM para yesallinai.com", homeDescription: "Compare modelos de fronteira e abertos por raciocínio, código, matemática, escrita, visão, preço, latência e arenas.", leaderboardTitle: "Rankings de IA", leaderboardDescription: "Explore rankings por caso de uso, família de benchmarks e restrições operacionais.", benchmarksTitle: "Benchmarks", benchmarksDescription: "Acompanhe cobertura, líderes por categoria, frescor e procedência dos dados.", modelsTitle: "Modelos", modelsDescription: "Catálogo normalizado de modelos de fronteira, open-weight, código, raciocínio, imagem e multimodais.", compareTitle: "Comparar modelos", compareDescription: "Compare qualidade, preço, velocidade, contexto e pontuações lado a lado.", newsTitle: "Notícias", newsDescription: "Acompanhe lançamentos, mudanças em benchmarks, preços e notas de avaliação.", arenasTitle: "Arenas", arenasDescription: "Rankings de preferência humana para chat, código, imagem e vídeo.", routerTitle: "Roteador de modelos", routerDescription: "Crie políticas de roteamento usando benchmark, preço, velocidade e confiabilidade.", servicesTitle: "Serviços", servicesDescription: "Serviços de implementação e consultoria para avaliação, rankings, roteamento e monitoramento.", apiTitle: "API", apiDescription: "Endpoints públicos para modelos, benchmarks, rankings, notícias e status do crawler.", communityTitle: "Comunidade", communityDescription: "Envie correções, fontes de benchmark, lançamentos de modelos e notas de avaliação.", searchTitle: "Busca", searchDescription: "Busque modelos, benchmarks, provedores e notícias.", benchmarkCoverage: "Cobertura de benchmarks", compositeScore: "Pontuação composta usando qualidade, código, arenas, velocidade e preço." },
    table: { rank: "Rank", model: "Modelo", provider: "Provedor", score: "Pontuação", coding: "Código", math: "Matemática", context: "Contexto", price: "Preço", speed: "Velocidade", benchmark: "Benchmark", category: "Categoria", leader: "Líder", bestScore: "Melhor pontuação", updated: "Atualizado" },
    footer: { product: "Produto", data: "Dados", company: "Empresa", description: "Inteligência independente para equipes que escolhem, roteiam e monitoram sistemas de IA." },
    admin: { title: "Console Admin", description: "Gerencie dados de modelos, fontes, lógica de ranking, crawlers e publicações." }
  })
};

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
