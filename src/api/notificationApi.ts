import api from "./axios";

export const fetchNotifications = async (
  page = 1,
  limit = 10,
  notificationType?: string
) => {
  const params: any = {
    page,
    limit,
  };

  if (notificationType) {
    params.notification_type = notificationType;
  }

  const response = await api.get(
    "/notifications",
    { params }
  );

  return response.data;
};