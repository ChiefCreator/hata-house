import clsx from "clsx";
import type { BaseComponent } from "../../types/root/BaseComponent";
import Button from "./compoundComponents/Button";
import { Info } from "./compoundComponents/Info/Info";
import { PaginationProvider } from "./hooks/usePaginationContext";
import styles from "./Pagination.module.scss";

interface PaginationProps extends BaseComponent {
	page: number;
	totalPages: number;
	children: React.ReactNode;
	onPageChange: (page: number) => void;
}

export default function Pagination({ children, className, ...props }: PaginationProps) {
	return (
		<PaginationProvider value={props}>
			<div className={clsx(styles.pagination, className)}>
				{children}
			</div>
		</PaginationProvider>
	)
}

Pagination.Button = Button;

Pagination.Info = Info;