const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export const calculatePriority =
(notification: any) => {

  const weight =
    weights[
      notification.Type as keyof typeof weights
    ];

  const timestamp =
    new Date(
      notification.Timestamp
    ).getTime();

  return {
    ...notification,
    score:
      weight * 1000000000000 +
      timestamp
  };
};