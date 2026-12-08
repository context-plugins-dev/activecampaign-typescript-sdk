import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type DocumentDownloadUrlResponse = {
  url: string;
  /** Seconds until the URL expires */
  expiresIn: number;
};

const documentDownloadUrlResponseProperties: s.Shape<DocumentDownloadUrlResponse> = {
  url: s.string(),
  expiresIn: s.int(),
  _keysMap: {
    expiresIn: "expires_in",
  },
};

export const documentDownloadUrlResponseInternalSchema: Schema<DocumentDownloadUrlResponse> =
  s.object<DocumentDownloadUrlResponse>(documentDownloadUrlResponseProperties);

export const documentDownloadUrlResponseSchema: Schema<DocumentDownloadUrlResponse> = s.lazySchema(() =>
  s.object<DocumentDownloadUrlResponse>({
    ...documentDownloadUrlResponseProperties,
    url: s.string().check(s.url()),
  }),
);
