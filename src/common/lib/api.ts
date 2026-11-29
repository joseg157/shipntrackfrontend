import {
  type Method,
  type AxiosRequestConfig,
  type AxiosError,
  type InternalAxiosRequestConfig,
  type AxiosInstance,
  create,
  isAxiosError,
} from 'axios';

import { type LoginResponse, ACCESS_TOKEN_KEY } from '@features/auth';
import { toast } from 'react-toastify';

const BASE_URL = 'https://localhost:44340/api/';

const excluidedUrls = ['Auth/login', 'Auth/logout', 'Auth/refreshToken'];

const apiSetup = create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

interface RequestConfig extends AxiosRequestConfig {
  method: Method;
}

const baseApiSetup =
  (setup: AxiosInstance) =>
  async <T>(configs: RequestConfig) => {
    const response = await setup.request<T>(configs);

    return response.data;
  };

const api = baseApiSetup(apiSetup);

apiSetup.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (accessToken) {
      const parsedToken = JSON.parse(accessToken);
      config.headers.Authorization = `Bearer ${parsedToken}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

apiSetup.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      retry?: boolean;
    };

    // avoid login, logout, refresh token
    const originalRequestUrl = originalRequest.url || '';

    if (excluidedUrls.some((url) => originalRequestUrl.includes(url))) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest.retry) {
      originalRequest.retry = true;

      try {
        const data = await api<LoginResponse>({
          method: 'GET',
          url: '/Auth/refreshToken',
        });

        if (data?.token) {
          const stringifyToken = JSON.stringify(data.token);
          localStorage.setItem(ACCESS_TOKEN_KEY, stringifyToken);
          originalRequest.headers.Authorization = `Bearer ${stringifyToken}`;
        }

        return apiSetup(originalRequest);
      } catch (refreshTokenError) {
        window.dispatchEvent(new Event('unauthorized'));
        toast.error('Session expired. Please log in again.', {
          toastId: 'session-expired',
        });

        return Promise.reject(refreshTokenError);
      }
    }

    return Promise.reject(error);
  },
);

export { api, isAxiosError };
export type { AxiosError, InternalAxiosRequestConfig } from 'axios';
