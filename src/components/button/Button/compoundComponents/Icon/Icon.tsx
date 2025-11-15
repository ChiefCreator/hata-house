import type { BaseComponent } from "../../../../../types/root/BaseComponent";

import clsx from "clsx";
import { useButtonContext } from "../../hooks/useButtonContext";
import styles from "./Icon.module.scss";

interface IconProps extends BaseComponent {
	children: React.ReactNode;
}

export default function Icon({ className, children }: IconProps) {
	const { variant } = useButtonContext();
	
	return (
		<div className={clsx(styles.icon, className)} data-variant={variant}>{children}</div>
	)
}
