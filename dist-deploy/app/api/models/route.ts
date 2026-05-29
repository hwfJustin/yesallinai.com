import { NextResponse } from "next/server";
import { models } from "@/lib/data";

export function GET() {
  return NextResponse.json({ data: models, count: models.length });
}
