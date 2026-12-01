import "server-only";
import { MongoClient } from "mongodb";
import { getDatabaseConfig } from "./config";

const state = globalThis as typeof globalThis & { portfolioMongo?: MongoClient };

export function getMongoClient(): MongoClient {
  if (!state.portfolioMongo) {
    const { uri } = getDatabaseConfig();
    state.portfolioMongo = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
      timeoutMS: 10000,
    });
  }
  return state.portfolioMongo;
}

export function getDatabase() {
  return getMongoClient().db(getDatabaseConfig().database);
}
