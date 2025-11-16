export const manufacturerKeys = {
  all: ["manufacturers"] as const,
  list: () => [...manufacturerKeys.all, "list"] as const,
  detail: (id: number) => [...manufacturerKeys.all, "detail", id] as const,
};