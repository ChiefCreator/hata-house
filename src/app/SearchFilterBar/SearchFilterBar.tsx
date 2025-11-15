import { useState } from "react";
import MainInput from "../../components/input/MainInput/MainInput";

import styles from "./SearchFilterBar.module.scss";

interface SearchFilterBarProps {

}

export default function SearchFilterBar({  }: SearchFilterBarProps) {
	const [name, setName] = useState("");

	return (
		<div className={styles.bar}>
			<form className={styles.form}>
				<MainInput
					className={styles.input}
					value={name}
					onChange={setName}
				/>
			</form>
		</div>
	)
}
