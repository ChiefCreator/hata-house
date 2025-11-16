import type { SparePartFilters } from "../../types/sparePart/sparePartFilters";

export const sparePartsKeys = {
  all: ["spareParts"] as const,
  list: () => [...sparePartsKeys.all, "list"] as const,
  listWithFilters: (filters?: SparePartFilters) => [sparePartsKeys.list(), { ...filters }] as const,
  detail: (id: string) => [...sparePartsKeys.all, "detail", id] as const,
};