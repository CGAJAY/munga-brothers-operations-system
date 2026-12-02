import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { smsService } from "@/services/sms/sms.service.js";
import type { SmsStatus, SmsType } from "@/constants/enums.js";

export const smsLogController = {
  list: asyncHandler(async (req, res) => {
    const { status, type } = req.query as { status?: SmsStatus; type?: SmsType };
    const logs = await smsService.list({ status, type });
    sendSuccess(res, logs);
  }),
};
