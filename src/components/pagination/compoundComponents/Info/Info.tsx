import { usePaginationContext } from "../../hooks/usePaginationContext";

import styles from "./Info.module.scss";

export function Info() {
	const { page, totalPages } = usePaginationContext();
	
	return (
		<div className={styles.info}>
			{page} / {totalPages}
		</div>
	);
}
