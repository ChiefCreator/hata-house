import { useCallback, useState } from "react";

interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

export function useAsync<T>() {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const run = useCallback(async (promise: Promise<T>) => {
    setState({ data: null, isLoading: true, error: null });

    try {
      const data = await promise;
      setState({ data, isLoading: false, error: null });
      return data;
    } catch (err: any) {
      setState({
        data: null,
        isLoading: false,
        error: err?.message || "error",
      });
    }
  }, [setState]);

  return {
    ...state,
    run,
  };
}
