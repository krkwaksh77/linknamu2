import { getDb } from "./mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

export async function recordClick(linkId: string) {
  const db = await getDb();
  await db
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
