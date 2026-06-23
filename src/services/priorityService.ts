import {
  calculatePriority
} from "../utils/priorityCalculator";

export const getTopNotifications = (
  notifications: any[],
  limit = 10
) => {

  return notifications
    .map(calculatePriority)
    .sort(
      (a, b) =>
        b.score - a.score
    )
    .slice(0, limit);
};