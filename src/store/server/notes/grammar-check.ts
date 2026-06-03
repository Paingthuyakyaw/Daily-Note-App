import { useMutation } from "@tanstack/react-query";

import { axios } from "@/constants/axios";
import type {
  GrammarCheckPayload,
  GrammarCheckResponse,
} from "@/types/grammar";

export const grammarCheck = async (
  payload: GrammarCheckPayload,
): Promise<GrammarCheckResponse> => {
  const { data } = await axios.post<GrammarCheckResponse>(
    "notes/grammar-check",
    {
      text: payload.text,
      language: payload.language ?? "en-US",
    },
  );
  return data;
};

export const useGrammarCheck = () => {
  return useMutation({
    mutationFn: grammarCheck,
    onSuccess: (data) => {
      console.log(data);
    },
  });
};
