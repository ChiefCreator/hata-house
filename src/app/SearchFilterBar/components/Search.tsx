import clsx from "clsx"
import Button from "../../../components/button/Button/Button"
import MainInput from "../../../components/input/MainInput/MainInput"
import type { BaseComponent } from "../../../types/root/BaseComponent"
import { useSparePartsContext } from "../../hooks/useSparePartsContext"
import styles from "./Search.module.scss"

interface SearchProps extends BaseComponent {

}

export default function Search({ className }: SearchProps) {
	const {
		name,
		changeName,
	} = useSparePartsContext();

	return (
		<div className={clsx(styles.search, className)}>
			<MainInput
				className={styles.input}
				value={name}
				placeholder="Введите название запчасти"
				onChange={changeName}
			/>

			<Button className={styles.send}>
				Найти
			</Button>
		</div>
	)
}
