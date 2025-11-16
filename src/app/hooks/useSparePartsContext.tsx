import { useCallback, useState } from "react";
import { useGetSpareParts } from "../../api/spareParts/hooks/useGetSpareParts";

import type { QueryObserverResult, RefetchOptions } from "@tanstack/react-query";
import { createContext, useContext } from 'react';
import type { SparePart } from "../../types/sparePart/sparePart";
import type { SparePartFilters } from "../../types/sparePart/sparePartFilters";

interface SparePartsContextType { 
	spareParts?: SparePart[];
	name: string;
	isSuccess: boolean;
	isLoading: boolean;
	isError: boolean;
	debouncedFilters?: SparePartFilters;
	page: number;
	totalPages: number;
	changeName: (val: string) => void;
	getSpareParts: (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<SparePart[], Error>>;
	changePage: (page: number) => void;
};

export const SparePartsContext = createContext<SparePartsContextType | undefined>(undefined);

export function SparePartsProvider({ children }: { children: React.ReactNode }) {
	const [name, setName] = useState('');
	const [page, setPage] = useState(1);
	const { refetch, data, isSuccess, isLoading, isError, debouncedFilters, totalPages } = useGetSpareParts({
		page,
		limit: 10,
		filters: { name: name.trim() },
	});

	const changeName = useCallback((val: string) => {
		setName(val);
	}, [setName]);

	const changePage = useCallback((page: number) => {
		setPage(page);
	}, [setPage]);

	return (
		<SparePartsContext.Provider value={{
			spareParts: data,
			name,
			isSuccess,
			isLoading,
			isError,
			debouncedFilters,
			page,
			totalPages,
			changeName,
			getSpareParts: refetch,
			changePage,
		}}>
			{children}
		</SparePartsContext.Provider>
	)
}

export function useSparePartsContext() {
	const context = useContext(SparePartsContext);

	if (!context) {
		throw new Error('useSpareParts must be used within a provider');
	}

	return context;
}