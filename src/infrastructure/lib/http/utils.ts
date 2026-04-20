import { type HttpHeaders, type MethodOptions } from "./types";

export const getHTTPBody = (
  body?: Record<string, unknown>,
): string | undefined => {
  if (body === undefined || body === null) return undefined;
  return JSON.stringify(body);
};

export const getHTTPHeaders = (options?: MethodOptions) => {
  const result: Record<HttpHeaders, string> = {} as Record<HttpHeaders, string>;

  if (options?.headers) {
    Object.assign(result, options.headers);
  }

  if (options?.body) {
    result["Content-Type"] = "application/json";
  }

  return result;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getHTTPParameters = (params?: Record<string, any>): string => {
  if (!params) return "";
  const result = new URLSearchParams();

  Object.entries(params).forEach(([k, v]) => {
    result.append(k, v);
  });

  return result.toString();
};
