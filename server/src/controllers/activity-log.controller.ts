import { asyncHandler, sendSuccess } from "@/utils/index.js";
import { activityLogService } from "@/services/activity-log.service.js";

export const activityLogController = {
  list: asyncHandler(async (req, res) => {
    const { entity, entityId, user } = req.query as { entity?: string; entityId?: string; user?: string };
    const logs = await activityLogService.list({ entity, entityId, user });
    sendSuccess(res, logs);
  }),
};
