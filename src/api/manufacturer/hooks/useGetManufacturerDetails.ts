import { useQuery } from "@tanstack/react-query";
import { manufacturerService } from "../manufacturerService";
import { manufacturerKeys } from "../queryKeys";
import type { GetOneReq } from "../types/serviceTypes";

export function useGetManufacturerDetails({ id }: GetOneReq) {
	return useQuery({
    queryKey: manufacturerKeys.detail(id),
    queryFn: async () => manufacturerService.getOne({ id }),
    enabled: false,
  });
};