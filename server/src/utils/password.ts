import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

// Bcrypt wrapper for User.password - Drivers have no login/credentials.
export const hashSecret = (plain: string): Promise<string> => bcrypt.hash(plain, SALT_ROUNDS);

export const compareSecret = (plain: string, hash: string): Promise<boolean> =>
  bcrypt.compare(plain, hash);
