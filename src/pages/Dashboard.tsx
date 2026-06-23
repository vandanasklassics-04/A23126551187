import { useEffect } from "react";
import { Typography } from "@mui/material";
import { useNotifications } from "../hooks/useNotifications";
import { getTopNotifications } from "../services/priorityService";
import { Log } from "../middleware/logger";

function Dashboard() {
  const { notifications, loading } = useNotifications();

  useEffect(() => {
    Log(
      "frontend",
      "info",
      "component",
      "Dashboard loaded successfully"
    );
  }, []);

  const topNotifications = getTopNotifications(
    (notifications as any)?.notifications || [],
    10
  );
  console.log(notifications);
console.log(topNotifications);

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h4" gutterBottom>
        Notification Dashboard
      </Typography>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <Typography variant="h5" sx={{ mt: 2, mb: 2 }}>
            Priority Inbox
          </Typography>
<p>
Count:
{
  topNotifications.length
}
</p>
          {topNotifications.map((item: any) => (
            <div
              key={item.ID}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "12px",
              }}
            >
              <b>{item.Type}</b>

              <p>{item.Message}</p>

              <small>{item.Timestamp}</small>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default Dashboard;