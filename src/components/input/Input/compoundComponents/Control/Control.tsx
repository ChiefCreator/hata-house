import { useControl } from "../../hooks/useControl";

import type { BaseComponent } from "../../../../../types/root/BaseComponent";

import clsx from "clsx";
import styles from "./Control.module.scss";

interface ControlProps extends BaseComponent {

}

export default function Control({ className }: ControlProps) {
	const { value, handleChange } = useControl();

	return (
		<input
			className={clsx(styles.inputItem, className)}
			value={value}
			onChange={handleChange}
		/>
	)
}
