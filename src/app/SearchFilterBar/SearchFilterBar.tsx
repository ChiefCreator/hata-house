import { useSparePartsContext } from "../hooks/useSparePartsContext";
import styles from "./SearchFilterBar.module.scss";
import Search from "./components/Search";

interface SearchFilterBarProps {

}

export default function SearchFilterBar({  }: SearchFilterBarProps) {
	const {
		getSpareParts,
	} = useSparePartsContext();

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		
		getSpareParts();
	}

	return (
		<div className={styles.bar}>
			<form className={styles.form} onSubmit={handleSubmit}>
				<Search />
			</form>
		</div>
	)
}
