import { activityLogRepository } from "@/repositories/activity-log.repository.js";

export const activityLogService = {
  // Never throws into its caller - a logging failure must not abort the
  // real business operation (often mid-transaction) that triggered it.
  log: async (
    userId: string | undefined,
    action: string,
    entity: string,
    entityId: string,
    description: string
  ): Promise<void> => {
    try {
      await activityLogRepository.create({ user: userId, action, entity, entityId, description });
    } catch (err) {
      console.error("Failed to write activity log:", err);
    }
  },

  list: (filter: { entity?: string; entityId?: string; user?: string } = {}) =>
    activityLogRepository.findAll(filter),
};
