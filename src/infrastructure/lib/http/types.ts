export type MethodOptions = {
  body?: Record<string, unknown>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params?: Record<string, any>;
  headers?: Record<string, string>;
};

export const HttpHeadersEnum = {
  contentType: "Content-Type",
} as const;

export type HttpHeaders =
  (typeof HttpHeadersEnum)[keyof typeof HttpHeadersEnum];
