import { MongoClient } from "mongodb";

// 개발 중 핫 리로드나 서버리스 재사용 시 연결이 계속 늘어나지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: Promise<MongoClient>;
};

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");

  if (!globalForMongo.mongoClient) {
    globalForMongo.mongoClient = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 })
      .connect()
      .catch((error) => {
        // 실패한 연결을 보관하지 않아야 다음 요청에서 다시 시도할 수 있습니다.
        globalForMongo.mongoClient = undefined;
        throw error;
      });
  }
  const client = await globalForMongo.mongoClient;
  return client.db(process.env.MONGODB_DB || "linknamu2");
}
