import clsx from "clsx";
import type { BaseComponent } from "../../../types/root/BaseComponent";
import type { SparePart } from "../../../types/sparePart/sparePart";
import styles from "./SparePartCard.module.scss";

interface SparePartCardProps extends BaseComponent {
	data: SparePart;
}

export default function SparePartCard({ className, data }: SparePartCardProps) {
	return (
		<div className={clsx(styles.card, className)}>
			<h3 className={styles.title}>{data.Name}</h3>

			<span className={styles.manufacturer}>Производитель: {data.ManufacturerName}</span>
			<span className={styles.manufacturer}>Ссылку на детализацию: {data.URL}</span>
		</div>
	)
}
