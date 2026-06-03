import { router } from "expo-router";

import { axios } from "@/constants/axios";
import { useBoundStore } from "@/store/client/use-store";
import { useMutation } from "@tanstack/react-query";

export interface LoginPayload {
  email: string;
  password: string;
}

interface LoginResponse {
  message: string;
  data: {
    accessToken: string;
  };
}

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const { data } = await axios.post<LoginResponse>("auth/login", payload, {
    skipAuthRedirect: true,
  });
  return data;
};

export const useLogin = () => {
  return useMutation({
    mutationFn: (payload: LoginPayload) => login(payload),
    onSuccess: (response) => {
      useBoundStore.getState().setAuth(response.data.accessToken);
      router.replace("/");
    },
    onError: (err) => {
      console.log(err);
    },
  });
};
