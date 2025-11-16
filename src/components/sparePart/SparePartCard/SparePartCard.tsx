import clsx from "clsx";
import { memo, useState } from "react";
import { useGetManufacturerDetails } from "../../../api/manufacturer/hooks/useGetManufacturerDetails";
import type { BaseComponent } from "../../../types/root/BaseComponent";
import type { SparePart } from "../../../types/sparePart/sparePart";
import Button from "../../button/Button/Button";
import Field from "./Field/Field";
import styles from "./SparePartCard.module.scss";

interface SparePartCardProps extends BaseComponent {
	data: SparePart;
}

export default memo(function SparePartCard({ className, data }: SparePartCardProps) {
	const [isShow, setIsShow] = useState(false);
	const { data: manufacturer, refetch: getManufacturer } = useGetManufacturerDetails({ id: data.ManufacturerId });

	const handleManufacturerClick = () =>{
		getManufacturer();
		setIsShow(prev => !prev);
	}

	return (
		<div className={clsx(styles.card, className)}>
			<div className={styles.head}>
				<h3 className={styles.title}>{data.Name}</h3>

				<Button
					className={styles.manufacturer}
					onClick={handleManufacturerClick}
				>{data.ManufacturerName}</Button>
			</div>

			<div className={styles.body}>
				<span className={styles.detalization}>Ссылку на детализацию: {data.URL}</span>
			</div>

			{(isShow && manufacturer) && (
				<div className={styles.manufacturerBlock}>
					<Field
						className={styles.manufacturerBlockField}
						label="Адрес"
						value={manufacturer.Address}
					/>
					<Field
						className={styles.manufacturerBlockField}
						label="Контакты"
						value={
							(manufacturer.ContactPhone || manufacturer.ContactPhone)
							? `${manufacturer.ContactPhone}, ${manufacturer.ContactPhone}`
							: undefined
						}
					/>
					<Field
						className={styles.manufacturerBlockField}
						label="Страна"
						value={manufacturer.Country}
					/>
					<Field
						className={styles.manufacturerBlockField}
						label="Тип производителя"
						value={
							manufacturer.ManufacturerTypes?.length
							? manufacturer.ManufacturerTypes.map(t => t.Name).join(", ")
							: undefined
						}
					/>
				</div>
			)}
		</div>
	)
})
