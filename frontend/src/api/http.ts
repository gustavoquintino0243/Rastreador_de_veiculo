import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const ACCESS_TOKEN_KEY = 'vehicle_tracking_access_token';
const REFRESH_TOKEN_KEY = 'vehicle_tracking_refresh_token';

export const http = axios.create({
  baseURL: API_URL,
});

export const tokenStorage = {
  getAccessToken: () => localStorage.getItem(ACCESS_TOKEN_KEY),
  getRefreshToken: () => localStorage.getItem(REFRESH_TOKEN_KEY),
  setTokens: (accessToken: string, refreshToken: string) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },
  clear: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};

let isRefreshing = false;
let queuedRequests: Array<(token: string) => void> = [];

http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStorage.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalConfig = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const status = error.response?.status;

    const shouldTryRefresh =
      status === 401 &&
      !originalConfig?._retry &&
      !originalConfig?.url?.includes('/auth/login') &&
      !originalConfig?.url?.includes('/auth/refresh');

    if (!shouldTryRefresh) {
      return Promise.reject(error);
    }

    const refreshToken = tokenStorage.getRefreshToken();
    if (!refreshToken) {
      tokenStorage.clear();
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve) => {
        queuedRequests.push((token: string) => {
          originalConfig.headers.Authorization = `Bearer ${token}`;
          resolve(http(originalConfig));
        });
      });
    }

    try {
      isRefreshing = true;
      originalConfig._retry = true;

      const refreshResponse = await axios.post(`${API_URL}/auth/refresh`, {
        refreshToken,
      });

      const newAccessToken = refreshResponse.data.accessToken as string;
      const newRefreshToken = refreshResponse.data.refreshToken as string;
      tokenStorage.setTokens(newAccessToken, newRefreshToken);

      queuedRequests.forEach((resolveRequest) => resolveRequest(newAccessToken));
      queuedRequests = [];

      originalConfig.headers.Authorization = `Bearer ${newAccessToken}`;
      return http(originalConfig);
    } catch (refreshError) {
      tokenStorage.clear();
      queuedRequests = [];
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
