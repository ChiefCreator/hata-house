import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useDebounce } from "../../../hooks/root/useDebounce";
import { sparePartsKeys } from "../queryKeys";
import { sparePartsService } from "../sparePartsService";
import type { GetAllReq } from "../types/serviceTypes";

export function useGetSpareParts(props: GetAllReq) {
  const { page, limit, filters } = props;
  const debouncedFilters = useDebounce(filters);

	const queryData = useQuery({
    queryKey: sparePartsKeys.listWithFilters(debouncedFilters),
    queryFn: async () => {
      return sparePartsService.getAll(props);
    },
  });

  const filteredData = useMemo(() => {
    const items = queryData.data;

    if (!items) return [];

    return items.filter(item => {
      if (debouncedFilters?.name) {
        if (!item.Name.toLowerCase().startsWith(debouncedFilters.name.toLowerCase())) {
          return false;
        }
      }

      return true;
    });

  }, [queryData.data, debouncedFilters]);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * limit;
    const end = start + limit;

    return filteredData.slice(start, end);
  }, [filteredData, page, limit]);

  return {
    ...queryData,
    filteredData,
    data: paginatedData,
    debouncedFilters,
    total: filteredData.length,
    totalPages: Math.ceil(filteredData.length / limit),
  }
};