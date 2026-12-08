import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { startSchema, type Start } from "./start.js";

export type MetaActiveCampaignApiV3AutomationsApi = {
  total?: string;
  starts?: Start[];
  /** @default true */
  filtered?: boolean;
  smsLogs?: unknown[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaActiveCampaignApiV3AutomationsApiSchema: Schema<MetaActiveCampaignApiV3AutomationsApi> =
  s.object<MetaActiveCampaignApiV3AutomationsApi>(
    {
      total: s.optional(s.string()),
      starts: s.optional(s.array(s.lazy(() => startSchema))),
      filtered: s.defaulted(s.boolean(), true),
      smsLogs: s.optional(s.array(s.unknown())),
    },
    { additionalProperties: s.json() },
  );
