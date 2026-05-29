import { NextResponse } from "next/server";
import { rankBy } from "@/lib/data";

export function GET() {
  return NextResponse.json({
    data: {
      overall: rankBy("score"),
      coding: rankBy("coding"),
      math: rankBy("math"),
      writing: rankBy("writing"),
      arena: rankBy("arena")
    }
  });
}
