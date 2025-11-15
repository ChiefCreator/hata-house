import type { BaseComponent } from "../../../types/root/BaseComponent";
import Input from "../Input/Input";

import clsx from "clsx";
import styles from "./MainInput.module.scss";

interface MainInputProps extends BaseComponent {
	value?: string;
	defaultValue?: string;
	onChange?: (val: string) => void;
}

export default function MainInput({ className, value, defaultValue, onChange }: MainInputProps) {
	return (
		<Input
			className={clsx(styles.input, className)}
			value={value}
			defaultValue={defaultValue}
			onChange={onChange}
		>
			<Input.Control className={styles.control} />
		</Input>
	)
}
