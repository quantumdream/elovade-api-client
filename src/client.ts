import { type $Fetch, ofetch } from "ofetch";
import type {
  FindConsumptionsQuery,
  FindConsumptionsResponse,
} from "./types.ts";

export class ElovadeApiClient {
  private fetch: $Fetch;

  constructor(baseURL: string, apiKey: string) {
    this.fetch = ofetch.create({
      baseURL: `${baseURL}/api/v1`,
      onRequest: ({ options }) => {
        const headers = new Headers({
          ...options.headers,
          Authorization: `Bearer ${apiKey}`,
        });
        options.headers = headers;
      },
    });
  }

  async findConsumptions(
    findConsumptionQuery: FindConsumptionsQuery
  ): Promise<FindConsumptionsResponse> {
    const { data } = await this.fetch<FindConsumptionsResponse>(
      "el-storage/consumptions",
      {
        query: findConsumptionQuery,
      }
    );

    return { data };
  }
}
