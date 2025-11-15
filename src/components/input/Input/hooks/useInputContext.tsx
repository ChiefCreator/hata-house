"use client"

import { createContext, useContext } from 'react';
import type { useInput } from "./useInput";

interface InputContextType extends ReturnType<typeof useInput> { 

};

export const InputContext = createContext<InputContextType | undefined>(undefined);

export const InputProvider = InputContext.Provider;

export function useInputContext() {
	const context = useContext(InputContext);

	if (!context) {
		throw new Error('useInputContext must be used within a provider');
	}

	return context;
}