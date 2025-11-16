import Pagination from "../components/pagination/Pagination";
import SparePartsList from "../components/sparePart/SparePartsList/SparePartsList";
import SearchFilterBar from "./SearchFilterBar/SearchFilterBar";

import Container from "../components/utils/Container/Container";
import styles from "./App.module.scss";
import { useSparePartsContext } from "./hooks/useSparePartsContext";

export default function Page() {
	const { page, totalPages, changePage } = useSparePartsContext();

	return (
		<Container className={styles.container}>
			<header className={styles.header}>
				<SearchFilterBar />
			</header>

			<div className={styles.content}>
				<SparePartsList />

				<Pagination
					className={styles.pagination}
					page={page}
					totalPages={totalPages}
					onPageChange={changePage}
				>
					<Pagination.Button type="prev" />

					<Pagination.Info />

					<Pagination.Button type="next" />
				</Pagination>
			</div>
		</Container>
	);
}