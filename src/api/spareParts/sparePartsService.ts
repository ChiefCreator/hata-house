import { apiClassic } from "../api";
import type { GetAllReq, GetAllRes } from "./types/serviceTypes";

class SparePartsService {
  constructor() {}

  private readonly BASE_URL_SEGMENT = "/vehicles/GetParts";
  private readonly api = apiClassic;

  async getAll({ filters }: GetAllReq) {
    const res = await this.api.get<GetAllRes>(this.BASE_URL_SEGMENT, {
      params: {
        ...filters,
        format: "json",
      },
    });

    let results = res?.data?.Results;

    if (filters?.name) {
      const needle = filters.name.toLowerCase();

      results = results.filter(item =>
        item.Name?.toLowerCase().startsWith(needle)
      );
    }

    return results;
  }
}

export const sparePartsService = new SparePartsService();