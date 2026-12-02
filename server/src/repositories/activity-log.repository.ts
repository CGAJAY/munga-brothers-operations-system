import { ActivityLog } from "@/db/models/activity-log.model.js";
import { omitUndefined } from "@/utils/omit-undefined.js";

interface CreateActivityLogInput {
  user?: string;
  action: string;
  entity: string;
  entityId: string;
  description: string;
}

interface ActivityLogFilter {
  entity?: string;
  entityId?: string;
  user?: string;
}

export const activityLogRepository = {
  create: (data: CreateActivityLogInput) => ActivityLog.create(data),

  findAll: (filter: ActivityLogFilter = {}) =>
    ActivityLog.find(omitUndefined(filter)).sort({ createdAt: -1 }),
};
