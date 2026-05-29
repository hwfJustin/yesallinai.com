import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    data: [
      { id: "run_seed_001", source: "openrouter", status: "success", createdAt: "2026-05-28T00:00:00.000Z", records: 6 },
      { id: "run_seed_002", source: "huggingface-open-llm", status: "queued", createdAt: "2026-05-28T00:10:00.000Z", records: 0 }
    ]
  });
}
