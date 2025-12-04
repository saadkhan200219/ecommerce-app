import { QueryClient } from "@tanstack/react-query";

export const API_URL = "http://192.168.100.53:8080";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});



