import { isAxiosError } from 'axios';
import { useCallback, useReducer } from 'react';

import { useLogin } from '@/store/server/auth/mutate';

type LoginFormErrors = {
  email: string;
  password: string;
  form: string;
};

type LoginFormState = {
  email: string;
  password: string;
  errors: LoginFormErrors;
};

type LoginFormAction =
  | { type: 'SET_FIELD'; field: 'email' | 'password'; value: string }
  | { type: 'SET_ERRORS'; errors: Partial<LoginFormErrors> }
  | { type: 'SET_FORM_ERROR'; message: string };

const initialState: LoginFormState = {
  email: '',
  password: '',
  errors: { email: '', password: '', form: '' },
};

function loginFormReducer(state: LoginFormState, action: LoginFormAction): LoginFormState {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        [action.field]: action.value,
        errors: {
          ...state.errors,
          [action.field]: '',
          form: '',
        },
      };
    case 'SET_ERRORS':
      return {
        ...state,
        errors: { ...state.errors, ...action.errors },
      };
    case 'SET_FORM_ERROR':
      return {
        ...state,
        errors: { ...state.errors, form: action.message },
      };
    default:
      return state;
  }
}

function validateLoginForm(email: string, password: string): Partial<LoginFormErrors> {
  return {
    email: email.trim() ? '' : 'Email required',
    password: password ? '' : 'Password required',
    form: '',
  };
}

function getLoginErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string } | undefined)?.message ??
      'Login failed. Please try again.'
    );
  }
  return 'Login failed. Please try again.';
}

export function useLoginForm() {
  const [state, dispatch] = useReducer(loginFormReducer, initialState);
  const loginMutation = useLogin();

  const setField = useCallback((field: 'email' | 'password', value: string) => {
    dispatch({ type: 'SET_FIELD', field, value });
  }, []);

  const submit = useCallback(() => {
    const fieldErrors = validateLoginForm(state.email, state.password);
    dispatch({ type: 'SET_ERRORS', errors: fieldErrors });

    if (fieldErrors.email || fieldErrors.password) {
      return;
    }

    loginMutation.mutate(
      { email: state.email.trim(), password: state.password },
      {
        onError: (error) => {
          dispatch({ type: 'SET_FORM_ERROR', message: getLoginErrorMessage(error) });
        },
      },
    );
  }, [loginMutation, state.email, state.password]);

  return {
    email: state.email,
    password: state.password,
    errors: state.errors,
    setField,
    submit,
    isPending: loginMutation.isPending,
  };
}
