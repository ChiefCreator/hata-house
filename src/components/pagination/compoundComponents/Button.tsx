import clsx from "clsx";
import type { BaseComponent } from "../../../types/root/BaseComponent";
import { usePaginationContext } from "../hooks/usePaginationContext";
import styles from "./Button.module.scss";

interface ButtonProps extends BaseComponent {
	type: "prev" | "next";
}

export default function Button({ className, type }: ButtonProps) {
	const { page, totalPages, onPageChange } = usePaginationContext();

	const isDisabled = type === "next" ? page >= totalPages : page <= 1;

	const handleClick = () => {
		onPageChange(type === "next" ? page + 1 : page - 1);
	}

	return (
		<button
			className={clsx(styles.button, className)}
			disabled={isDisabled}
			onClick={handleClick}
		>
			{type === "prev" ? "Prev" : "Next"}
		</button>
	);
}
