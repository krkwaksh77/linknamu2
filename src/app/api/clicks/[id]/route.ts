import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 등록된 링크만 집계해 임의의 데이터가 쌓이지 않게 합니다.
  if (!profile.links.some((link) => link.id === id)) {
    return NextResponse.json({ error: "존재하지 않는 링크입니다." }, { status: 404 });
  }

  try {
    const count = await recordClick(id);
    return NextResponse.json({ count });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 503 });
  }
}
