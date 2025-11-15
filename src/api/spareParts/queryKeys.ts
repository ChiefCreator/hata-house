export const sparePartsKeys = {
  all: ["spareParts"] as const,
  list: () => [...sparePartsKeys.all, "list"] as const,
  detail: (id: string) => [...sparePartsKeys.all, "detail", id] as const,
};