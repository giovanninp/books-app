import type { MethodOptions } from "./types";
import { getHTTPBody, getHTTPHeaders, getHTTPParameters } from "./utils";

class HTTPClient {
  private readonly baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  async get(
    url: string,
    options?: MethodOptions,
    signal?: AbortSignal,
  ): Promise<Response> {
    const response = await fetch(this.getURL(url, options?.params), {
      body: getHTTPBody(options?.body),
      method: "GET",
      signal,
      headers: getHTTPHeaders(options),
    });
    return response;
  }

  private getURL(suffix: string = "", params?: Record<string, string>) {
    if (params) {
      return `${this.baseURL}${suffix}?${getHTTPParameters(params)}`;
    }
    return `${this.baseURL}${suffix}`;
  }
}

export { HTTPClient };
