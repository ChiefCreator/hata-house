import type { Manufacturer } from "../../../types/manufacturer/manufacturer";

export interface GetOneReq {
	id: number;
}

export interface GetOneRes {
	Count: number;
  Message: string;
  SearchCriteria: string | null;
  Results: Manufacturer[];
}