import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "../../../hooks/root/useDebounce";
import { sparePartsKeys } from "../queryKeys";
import { sparePartsService } from "../sparePartsService";
import type { GetAllReq } from "../types/serviceTypes";

export function useGetSpareParts(props: GetAllReq) {
  const debouncedFilters = useDebounce(props.filters);

	const queryData = useQuery({
    queryKey: sparePartsKeys.listWithFilters(debouncedFilters),
    queryFn: async () => {
      const res = await sparePartsService.getAll(props);
      return res;
    },
  });

  return {
    ...queryData,
    debouncedFilters,
  }
};