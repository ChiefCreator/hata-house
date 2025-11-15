import { useInputContext } from "./useInputContext";

export function useControl() {
	const { value, handleChange } = useInputContext();

	return {
		value,
		handleChange,
	}
}