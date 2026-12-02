import type { ISmsProvider } from "./sms-provider.js";

// Default provider for dev/test - logs instead of sending, and always
// reports success so the calling flow (dispatch, delivery updates) behaves
// the same whether or not a real SMS account is configured.
export const noopSmsProvider: ISmsProvider = {
  send: async ({ to, message }) => {
    console.info(`[SMS:noop] to=${to} message="${message}"`);
    return { success: true };
  },
};
