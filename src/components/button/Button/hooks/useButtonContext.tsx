import { createContext, useContext } from 'react';
import type { ButtonVariant } from "../Button";

interface ButtonContextType { 
	variant?: ButtonVariant;
};

export const ButtonContext = createContext<ButtonContextType | undefined>(undefined);

export const ButtonProvider = ButtonContext.Provider;

export function useButtonContext() {
	const context = useContext(ButtonContext);

	if (!context) {
		throw new Error('useButtonContext must be used within a provider');
	}

	return context;
}