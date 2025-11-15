import clsx from "clsx"
import Button from "../../../components/button/Button/Button"
import MainInput from "../../../components/input/MainInput/MainInput"
import type { BaseComponent } from "../../../types/root/BaseComponent"
import styles from "./Search.module.scss"

interface SearchProps extends BaseComponent {
	value: string;
	onChange: (val: string) => void;
}

export default function Search({ className, value, onChange }: SearchProps) {
	return (
		<div className={clsx(styles.search, className)}>
			<MainInput
				className={styles.input}
				value={value}
				onChange={onChange}
			/>

			<Button className={styles.send}>
				Найти
			</Button>
		</div>
	)
}
