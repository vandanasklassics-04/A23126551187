import api from "../api/axios";

export async function Log(
  stack: string,
  level: string,
  packageName: string,
  message: string
) {
  try {
    await api.post("/logs", {
      stack,
      level,
      package: packageName,
      message
    });
  } catch (error) {
    console.error(error);
  }
}