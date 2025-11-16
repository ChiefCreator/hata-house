import { apiClassic } from "../api";
import type { GetOneReq, GetOneRes } from "./types/serviceTypes";

class ManufacturerService {
  constructor() {}

  private readonly BASE_URL_SEGMENT = "/vehicles/getmanufacturerdetails";
  private readonly api = apiClassic;

  async getOne({ id }: GetOneReq) {
    const res = await this.api.get<GetOneRes>(`${this.BASE_URL_SEGMENT}/${id}`, {
      params: {
        format: "json",
      },
    });

    return res.data.Results[0];
  }
}

export const manufacturerService = new ManufacturerService();