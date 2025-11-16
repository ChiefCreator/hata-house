import type { SparePart } from "../../../types/sparePart/sparePart";
import type { SparePartFilters } from "../../../types/sparePart/sparePartFilters";

export interface GetAllReq {
	filters?: SparePartFilters;
}

export interface GetAllRes {
	Count: number;
	Message: string;
	Results: SparePart[];
	SearchCriteria: string;
}