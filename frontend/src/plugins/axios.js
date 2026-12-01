import axios from "axios";
import { useAuthStore } from "@/store/authStore";
// import { config } from "dotenv";

const apiClient = axios.create({
  // Produksi: '/api/' (satu domain dengan frontend di Vercel).
  // Lokal (npm run serve): isi VUE_APP_API_URL di frontend/.env.development.
  baseURL: process.env.VUE_APP_API_URL || "/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  const token = authStore.token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('Token disertakan:', token)
  }else{
    console.warn('No token found')
  }
  return config;
}),
  (error) => {
    return Promise.reject(error);
  };

export default apiClient;
