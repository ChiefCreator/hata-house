import { useCallback } from "react";
import { useValue } from "../../../../hooks/root/useValue";

interface UseInput {
	value?: string;
	defaultValue?: string;
	onChange?: (val: string) => void;
}

export function useInput({ value: controlledValue, defaultValue, onChange }: UseInput) {
	const { value, isControlled, changeValue } = useValue({
		controlledValue,
		defaultValue,
		onChange,
	});

	const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		changeValue(e.target.value);
	}, [changeValue]);

	return {
		value,
		isControlled,
		changeValue,
		handleChange,
	}
}