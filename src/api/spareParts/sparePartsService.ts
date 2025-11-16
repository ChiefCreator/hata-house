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

    return res.data.Results;
  }
}

export const sparePartsService = new SparePartsService();