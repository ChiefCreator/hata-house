import { useSparePartsContext } from "../../../app/hooks/useSparePartsContext";
import SparePartCard from "../SparePartCard/SparePartCard";
import styles from "./SparePartsList.module.scss";

interface SparePartsListProps {

}

export default function SparePartsList({ }: SparePartsListProps) {
	const { spareParts, debouncedFilters, isSuccess, isLoading, isError } = useSparePartsContext();

	if (isError) {
		return "Ошибка получения запчастей";
	}

	if (isLoading) {
		return "Загрузка...";
	}

	if (isSuccess && !spareParts?.length) {
		return (
			<span>Ничего не найдено по названию "{debouncedFilters?.name}"</span>
		)
	}

	return (
		<ul className={styles.list}>
			{spareParts?.map(data => (
				<li className={styles.item} key={data.Name}>
					<SparePartCard data={data} />
				</li>
			))}
		</ul>
	)
}
