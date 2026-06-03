import { router } from 'expo-router';
import Axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

import { useBoundStore } from '@/store/client/use-store';

declare module 'axios' {
  export interface AxiosRequestConfig {
    skipAuthRedirect?: boolean;
  }
}

export const axios = Axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

axios.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useBoundStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axios.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    const skipAuthRedirect = error.config?.skipAuthRedirect;

    if ((status === 401 || status === 403) && !skipAuthRedirect) {
      useBoundStore.getState().removeAuth();
      router.replace('/auth');
    }

    return Promise.reject(error);
  },
);
