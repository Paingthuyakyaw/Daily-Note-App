import { isAxiosError } from 'axios';
import { useCallback, useReducer } from 'react';

import { useGrammarCheck } from '@/store/server/notes/grammar-check';
import type { GrammarMatch } from '@/types/grammar';

type GrammarCheckFormState = {
  text: string;
  textError: string;
  formError: string;
  matches: GrammarMatch[] | null;
};

type GrammarCheckFormAction =
  | { type: 'SET_TEXT'; value: string }
  | { type: 'SET_TEXT_ERROR'; message: string }
  | { type: 'SET_FORM_ERROR'; message: string }
  | { type: 'SET_MATCHES'; matches: GrammarMatch[] }
  | { type: 'CLEAR_FEEDBACK' };

const initialState: GrammarCheckFormState = {
  text: '',
  textError: '',
  formError: '',
  matches: null,
};

function grammarCheckFormReducer(
  state: GrammarCheckFormState,
  action: GrammarCheckFormAction,
): GrammarCheckFormState {
  switch (action.type) {
    case 'SET_TEXT':
      return {
        ...state,
        text: action.value,
        textError: '',
        formError: '',
      };
    case 'SET_TEXT_ERROR':
      return { ...state, textError: action.message };
    case 'SET_FORM_ERROR':
      return { ...state, formError: action.message, matches: null };
    case 'SET_MATCHES':
      return { ...state, matches: action.matches, formError: '' };
    case 'CLEAR_FEEDBACK':
      return { ...state, matches: null };
    default:
      return state;
  }
}

function getGrammarCheckErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string } | undefined)?.message ??
      'Grammar check failed. Please try again.'
    );
  }
  return 'Grammar check failed. Please try again.';
}

export function useGrammarCheckForm() {
  const [state, dispatch] = useReducer(grammarCheckFormReducer, initialState);
  const grammarCheckMutation = useGrammarCheck();

  const setText = useCallback((value: string) => {
    dispatch({ type: 'SET_TEXT', value });
  }, []);

  const check = useCallback(() => {
    const trimmed = state.text.trim();
    if (!trimmed) {
      dispatch({ type: 'SET_TEXT_ERROR', message: 'Please enter some text to check' });
      dispatch({ type: 'CLEAR_FEEDBACK' });
      return;
    }

    grammarCheckMutation.mutate(
      { text: trimmed, language: 'en-US' },
      {
        onSuccess: (response) => {
          dispatch({ type: 'SET_MATCHES', matches: response.data.matches });
        },
        onError: (error) => {
          dispatch({ type: 'SET_FORM_ERROR', message: getGrammarCheckErrorMessage(error) });
        },
      },
    );
  }, [grammarCheckMutation, state.text]);

  return {
    text: state.text,
    textError: state.textError,
    formError: state.formError,
    matches: state.matches,
    setText,
    check,
    isPending: grammarCheckMutation.isPending,
  };
}
