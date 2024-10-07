import type { UseFetchOptions } from 'nuxt/app'
import { useRequestHeaders } from "nuxt/app";
import { useRuntimeConfig } from '#imports';
import axios, { type AxiosRequestConfig, type AxiosResponse, AxiosError } from 'axios';


export async function useApiFetch<T>(path: string, options: AxiosRequestConfig = {}, login: boolean = false) {
  const config = useRuntimeConfig();
  const API_GATEWAY = config.public.API_GATEWAY as string;

  const instance = axios.create({
    baseURL: API_GATEWAY,
  });

  const authStore = useAuthStore();
  const token = authStore.userData;
  const userId = authStore.userIdData;

  // // Add Cookie to headers if available
  instance.defaults.headers.common['Cookie'] = `adminId=${userId}; jwtToken=${token}`;
  instance.defaults.headers.common['Token'] = token;

  try {
    const response = await instance.request<T>({ url: path, ...options });
    return response;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<any>;
      if (axiosError.response) {
        if (axiosError.response.data.metaData.code === 401) {
          navigateTo('/login');
        } else if (axiosError.response.data.metaData.code === 500) {
          throw new Error('service is not available');
        }
        throw axiosError.response.data;
      } else {

        throw new Error('service is not available');
      }
    } else {
      throw new Error('service is not available');
    }
  }
}
