import { NextResponse } from "next/server";
import { news } from "@/lib/data";

export function GET() {
  return NextResponse.json({ data: news, count: news.length });
}
