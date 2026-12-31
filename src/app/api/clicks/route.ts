import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

// 빌드 시점의 값으로 고정되지 않고 요청할 때마다 DB에서 읽습니다.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const counts = await getClickCounts(profile.links.map((link) => link.id));
    return NextResponse.json(counts, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 503 });
  }
}
