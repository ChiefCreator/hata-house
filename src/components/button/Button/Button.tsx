import Icon from "./compoundComponents/Icon/Icon";
import Title from "./compoundComponents/Title/Title";

import { ButtonProvider } from "./hooks/useButtonContext";

import clsx from "clsx";
import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends React.ComponentProps<"button"> {
	children: React.ReactNode;
	variant?: ButtonVariant;
}

export default function Button({ className, children, variant = "primary", ...props }: ButtonProps) {
	return (
		<ButtonProvider value={{ variant }}>
			<button
				className={clsx(styles.button, className)}
				data-variant={variant}
				{...props}
			>
				{children}
			</button>
		</ButtonProvider>
	)
}

Button.Title = Title;

Button.Icon = Icon;