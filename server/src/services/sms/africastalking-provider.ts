import type { ISmsProvider } from "./sms-provider.js";

// Real integration point for Africa's Talking - deferred since the SDK
// isn't installed and there are no live credentials yet. Wire this up by
// installing `africastalking`, constructing a client from
// env.AT_API_KEY/env.AT_USERNAME, and calling its SMS send endpoint here.
export const africasTalkingProvider: ISmsProvider = {
  send: async () => {
    throw new Error(
      "AfricasTalkingProvider is not implemented yet - install the africastalking SDK and wire AT_API_KEY/AT_USERNAME here"
    );
  },
};
