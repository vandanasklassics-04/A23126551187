import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notificationApi";

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<any>({
    notifications: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications()
      .then((data) => {
        setNotifications(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return {
    notifications,
    loading
  };
};