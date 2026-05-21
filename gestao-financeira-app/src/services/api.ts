import axios from "axios";

const apiHost = process.env.EXPO_PUBLIC_API_URL ?? "http://10.0.2.2:3333";

export const api = axios.create({
  baseURL: apiHost,
  timeout: 10000
});
