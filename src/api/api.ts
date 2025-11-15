import axios, { type CreateAxiosDefaults } from "axios";

const options: CreateAxiosDefaults = {
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
}

export const apiClassic = axios.create(options);

apiClassic.interceptors.response.use((response) => response, (error) => {
  if (error.response) {
    console.error("Ошибка ответа:", error.response.data);
  } else if (error.request) {
    console.error("Нет ответа от сервера:", error.request);
  } else {
    console.error("Ошибка запроса:", error.message);
  }

  return Promise.reject(error);
});