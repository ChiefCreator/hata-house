import clsx from "clsx";
import styles from "./Title.module.scss";

import type { BaseComponent } from "../../../../../types/root/BaseComponent";
import { useButtonContext } from "../../hooks/useButtonContext";

interface TitleProps extends BaseComponent {
	children: React.ReactNode;
}

export default function Title({ className, children }: TitleProps) {
	const { variant } = useButtonContext();

	return (
		<span className={clsx(styles.title, className)} data-variant={variant}>{children}</span>
	)
}
