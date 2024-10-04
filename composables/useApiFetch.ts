import type { UseFetchOptions } from 'nuxt/app'
import { useRequestHeaders } from "nuxt/app";
import { useRuntimeConfig } from '#imports';

export function useApiFetch<T>(path: string, options: UseFetchOptions<T> = {}) {
  const config = useRuntimeConfig();
  const API_GATEWAY = config.public.API_GATEWAY as string;

  console.log("API_GATEWAY", API_GATEWAY);
  
  let headers: any = {
    accept: "application/json",
    referer: API_GATEWAY
  }

  const token = useCookie('jwtToken');

  if (token.value) {
    headers['jwtToken'] = token.value as string;
  }

  if (process.server) {
    headers = {
      ...headers,
      ...useRequestHeaders(["referer", "cookie"]),
    }
  }


  return useFetch(API_GATEWAY + path, {
    credentials: "include",
    watch: false,
    ...options,
    headers: {
      ...headers,
      ...options?.headers
    }
  });
}