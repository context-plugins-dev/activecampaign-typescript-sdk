import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type LocaleCatalogsResponse = {
  /**
   * Supported language catalog. Keys are the values to send back on writes (e.g. "english",
   * "german"); values are display labels.
   */
  languages: Record<string, string>;
  /**
   * Supported timezone catalog. Keys are the IANA identifiers to send back on writes (e.g.
   * "America/Chicago"); values are display labels.
   */
  timezones: Record<string, string>;
};

export const localeCatalogsResponseSchema: Schema<LocaleCatalogsResponse> = s.object<LocaleCatalogsResponse>({
  languages: s.record(s.string(), s.string()),
  timezones: s.record(s.string(), s.string()),
});
