import mongoose from "mongoose";

/* Serverless-safe MongoDB connection.
 *
 * On Vercel (and in `next dev` with hot reload) modules can be re-evaluated
 * many times, so the connection promise is cached on `globalThis`. A new
 * connection is only opened when no cached one exists — never per request. */

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

const globalForMongoose = globalThis as unknown as { __ajayverseMongoose?: MongooseCache };
const cache: MongooseCache = (globalForMongoose.__ajayverseMongoose ??= { conn: null, promise: null });

export class MongoNotConfiguredError extends Error {
  constructor() {
    super("MONGODB_URI is not set");
    this.name = "MongoNotConfiguredError";
  }
}

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI?.trim());
}

export async function connectToDatabase(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) throw new MongoNotConfiguredError();

  if (cache.conn) return cache.conn;

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 6000,
        socketTimeoutMS: 20000,
      })
      .catch((err) => {
        // Allow a retry on the next request instead of caching the failure forever.
        cache.promise = null;
        throw err;
      });
  }

  cache.conn = await cache.promise;
  return cache.conn;
}
