import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bounceLogSchema, type BounceLog } from "./bounce-log.js";

export type ContactsBounceLogsResponse = {
  bounceLogs?: BounceLog[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactsBounceLogsResponseSchema: Schema<ContactsBounceLogsResponse> =
  s.object<ContactsBounceLogsResponse>(
    {
      bounceLogs: s.optional(s.array(s.lazy(() => bounceLogSchema))),
    },
    { additionalProperties: s.json() },
  );
