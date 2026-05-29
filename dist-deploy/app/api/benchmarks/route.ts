import { NextResponse } from "next/server";
import { benchmarks } from "@/lib/data";

export function GET() {
  return NextResponse.json({ data: benchmarks, count: benchmarks.length });
}
