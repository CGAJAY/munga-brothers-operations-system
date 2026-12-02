import mongoose, { type ClientSession } from "mongoose";

type TransactionCallback<T> = (session: ClientSession) => Promise<T>;

// Runs `callback` inside a MongoDB transaction: starts a session and lets
// session.withTransaction() commit/abort/retry it automatically. Used
// anywhere multiple writes must succeed or fail together (e.g. creating an
// order while creating its order items, or assigning a delivery while
// flipping driver/truck/order status).
export const withTransaction = async <T>(callback: TransactionCallback<T>): Promise<T> => {
  const session = await mongoose.startSession();

  try {
    return await session.withTransaction(() => callback(session));
  } finally {
    await session.endSession();
  }
};
