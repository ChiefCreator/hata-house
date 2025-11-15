import { useQuery } from "@tanstack/react-query";
import { sparePartsKeys } from "../queryKeys";
import { sparePartsService } from "../sparePartsService";
import type { GetAllReq } from "../types/serviceTypes";

export function useGetSpareParts(props: GetAllReq) {
	return useQuery({
    queryKey: sparePartsKeys.list(),
    queryFn: () => sparePartsService.getAll(props),
  });
};