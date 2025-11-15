import { useInput } from "./hooks/useInput";

import Control from "./compoundComponents/Control/Control";
import { InputProvider } from "./hooks/useInputContext";

import type { BaseComponent } from "../../../types/root/BaseComponent";

import clsx from "clsx";
import styles from "./Input.module.scss";

interface InputProps extends BaseComponent {
	value?: string;
	defaultValue?: string;
	children: React.ReactNode;
	onChange?: (val: string) => void;
}

export default function Input({ className, value: controlledValue, defaultValue, children, onChange }: InputProps) {
	const inputData = useInput({ value: controlledValue, defaultValue, onChange });

	return (
		<InputProvider value={inputData}>
			<div className={clsx(styles.input, className)}>
				{children}
			</div>
		</InputProvider>
	)
}

Input.Control = Control;
