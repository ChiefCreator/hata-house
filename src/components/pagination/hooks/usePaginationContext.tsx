import { createContext, useContext } from 'react';

interface PaginationContextType { 
	page: number;
	totalPages: number;
	onPageChange: (page: number) => void;
};

export const PaginationContext = createContext<PaginationContextType | undefined>(undefined);

export const PaginationProvider = PaginationContext.Provider;

export function usePaginationContext() {
	const context = useContext(PaginationContext);

	if (!context) {
		throw new Error('usePaginationContext must be used within a provider');
	}

	return context;
}