import styles from "./SearchFilterBar.module.scss";
import Search from "./components/Search";
import { useSearchFilterBar } from "./hooks/useSearchFilterBar";

interface SearchFilterBarProps {

}

export default function SearchFilterBar({  }: SearchFilterBarProps) {
	const {
		spareParts,
		name,
		changeName,
		getSpareParts,
	} = useSearchFilterBar();

	console.log(spareParts, getSpareParts)

	return (
		<div className={styles.bar}>
			<form className={styles.form}>
				<Search value={name} onChange={changeName} />
			</form>
		</div>
	)
}
