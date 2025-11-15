import { useState } from "react";
import { useGetSpareParts } from "../../../api/spareParts/hooks/useGetSpareParts";

export function useSearchFilterBar() {
	const [name, setName] = useState('');
	const { refetch, data } = useGetSpareParts({ filters: { name } });

	const changeName = (val: string) => {
		setName(val);
	}
	
	return {
		spareParts: data,
		name,
		changeName,
		getSpareParts: refetch,
	};
}