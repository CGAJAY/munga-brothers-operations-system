import { env } from "@/constants/env.schema.js";
import { smsLogRepository } from "@/repositories/sms-log.repository.js";
import { noopSmsProvider } from "./noop-sms-provider.js";
import { africasTalkingProvider } from "./africastalking-provider.js";
import type { SmsStatus, SmsType } from "@/constants/enums.js";

const provider =
  env.NODE_ENV === "production" && env.AT_API_KEY ? africasTalkingProvider : noopSmsProvider;

interface SendInput {
  to: string;
  message: string;
  type: SmsType;
  deliveryId?: string;
}

export const smsService = {
  // Never throws - a down/misconfigured SMS provider must not break the
  // dispatch/delivery-status flow that triggered it. The real outcome is
  // always recorded to SmsLog regardless of which branch ran.
  send: async ({ to, message, type, deliveryId }: SendInput): Promise<void> => {
    let success = false;

    try {
      const result = await provider.send({ to, message });
      success = result.success;
    } catch (err) {
      console.error("SMS send failed:", err);
    }

    await smsLogRepository.create({
      recipientPhone: to,
      message,
      status: success ? "Sent" : "Failed",
      type,
      delivery: deliveryId,
    });
  },

  list: (filter: { status?: SmsStatus; type?: SmsType } = {}) => smsLogRepository.findAll(filter),
};
