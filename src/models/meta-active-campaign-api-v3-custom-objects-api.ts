import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaActiveCampaignApiV3CustomObjectsApi = {
  /** @default 0 */
  total?: number;
  /** @default 0 */
  count?: number;
  /** @default 0 */
  limit?: number;
  /** @default 0 */
  offset?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaActiveCampaignApiV3CustomObjectsApiSchema: Schema<MetaActiveCampaignApiV3CustomObjectsApi> =
  s.object<MetaActiveCampaignApiV3CustomObjectsApi>(
    {
      total: s.defaulted(s.int(), 0),
      count: s.defaulted(s.int(), 0),
      limit: s.defaulted(s.int(), 0),
      offset: s.defaulted(s.int(), 0),
    },
    { additionalProperties: s.json() },
  );
