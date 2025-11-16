import clsx from "clsx";
import { memo } from "react";
import type { BaseComponent } from "../../../../types/root/BaseComponent";
import styles from "./Field.module.scss";

interface FieldProps extends BaseComponent {
	value?: string;
	label: string;
}

export default memo(function Field({ className, value, label }: FieldProps) {
	if (!value) return null;
	
	return (
		<div className={clsx(styles.field, className)}>
			<div className={styles.label}>{label}</div>

			<div className={styles.value}>{value}</div>
		</div>
	)
})
