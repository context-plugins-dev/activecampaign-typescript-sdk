import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SmsBroadcastsRecipientsExportRequest = {
  startDate?: string;
  endDate?: string;
  engagement?: string[];
  deliverability?: string[];
  search?: string;
  order?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsBroadcastsRecipientsExportRequestSchema: Schema<SmsBroadcastsRecipientsExportRequest> =
  s.object<SmsBroadcastsRecipientsExportRequest>(
    {
      startDate: s.optional(s.dateOnly()),
      endDate: s.optional(s.dateOnly()),
      engagement: s.optional(s.array(s.string())),
      deliverability: s.optional(s.array(s.string())),
      search: s.optional(s.string()),
      order: s.optional(s.record(s.string(), s.unknown())),
      _keysMap: {
        startDate: "start_date",
        endDate: "end_date",
      },
    },
    { additionalProperties: s.json() },
  );
