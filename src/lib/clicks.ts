import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

async function clicksCollection() {
  return (await getDb()).collection<ClickDoc>("clicks");
}

/** 클릭 수를 1 늘리고 늘어난 값을 돌려줍니다. */
export async function recordClick(linkId: string): Promise<number> {
  const clicks = await clicksCollection();
  const doc = await clicks.findOneAndUpdate(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
    { upsert: true, returnDocument: "after" },
  );
  if (!doc) throw new Error("클릭 수 갱신 결과를 받지 못했습니다.");
  return doc.count;
}

/** 여러 링크의 클릭 수를 한 번에 가져옵니다. 기록이 없는 링크는 0입니다. */
export async function getClickCounts(linkIds: string[]): Promise<Record<string, number>> {
  const clicks = await clicksCollection();
  const docs = await clicks.find({ _id: { $in: linkIds } }).toArray();
  const saved = new Map(docs.map((doc) => [doc._id, doc.count]));
  return Object.fromEntries(linkIds.map((id) => [id, saved.get(id) ?? 0]));
}
