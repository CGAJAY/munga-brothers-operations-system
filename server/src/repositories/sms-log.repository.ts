import { SmsLog } from "@/db/models/sms-log.model.js";
import { omitUndefined } from "@/utils/omit-undefined.js";
import type { SmsStatus, SmsType } from "@/constants/enums.js";

interface CreateSmsLogInput {
  recipientPhone: string;
  message: string;
  status: SmsStatus;
  type: SmsType;
  delivery?: string;
}

interface SmsLogFilter {
  status?: SmsStatus;
  type?: SmsType;
}

export const smsLogRepository = {
  create: (data: CreateSmsLogInput) => SmsLog.create(data),

  findAll: (filter: SmsLogFilter = {}) => SmsLog.find(omitUndefined(filter)).sort({ createdAt: -1 }),
};
