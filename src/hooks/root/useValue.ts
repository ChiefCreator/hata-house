import { useCallback, useState } from "react";

interface UseValueProps {
	controlledValue?: string;
	defaultValue?: string;
	onChange?: (val: string) => void;
}

export function useValue({ controlledValue, defaultValue, onChange }: UseValueProps) {
	const isControlled = controlledValue !== undefined;

	const [internalValue, setInternalValue] = useState(defaultValue);

	const value = isControlled ? controlledValue : internalValue;

	const changeValue = useCallback((value: string) => {
		if (!isControlled) {
      setInternalValue(value);
    }

		onChange?.(value);
	}, [isControlled, setInternalValue, onChange])

  return {
    value,
    isControlled,
    changeValue,
  }
}