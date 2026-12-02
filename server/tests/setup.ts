import { beforeAll, afterAll, afterEach } from "vitest";
import mongoose from "mongoose";
import { MongoMemoryReplSet } from "mongodb-memory-server";

let mongod: MongoMemoryReplSet;

beforeAll(async () => {
  // A single-node replica set, not a plain MongoMemoryServer - multi-document
  // transactions (used by withTransaction, e.g. OrderService.createOrder)
  // require a replica set and fail outright against a standalone mongod.
  mongod = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
  await mongoose.connect(mongod.getUri());
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  await Promise.all(Object.values(collections).map((collection) => collection.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});
