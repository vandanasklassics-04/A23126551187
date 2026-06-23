import axios from "axios";
import { BASE_URL, TOKEN } from "../utils/constants";

const api = axios.create({
  baseURL: BASE_URL
});

api.interceptors.request.use((config) => {

  config.headers.Authorization =
    `Bearer ${TOKEN}`;

  return config;
});

export default api;