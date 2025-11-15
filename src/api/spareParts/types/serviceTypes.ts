import type { SparePart } from "../../../types/sparePart/sparePart";

export interface GetAllReq {
	filters?: {
		name?: string;
	}
}

export interface GetAllRes {
	Count: number;
	Message: string;
	Results: SparePart[];
	SearchCriteria: string;
}